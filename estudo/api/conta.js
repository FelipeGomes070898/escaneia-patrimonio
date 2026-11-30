/* API de contas na nuvem da Rota do Concurso (Vercel Function + Vercel Blob privado).
   Uma conta = um arquivo privado c/<sha256(login)>.json. A senha nunca chega aqui: o navegador envia só o
   resultado do PBKDF2 (h) e o servidor guarda apenas o SHA-256 dele. Sessões = tokens aleatórios (guardados só em hash). */
const crypto = require('crypto');
const { put, get, del, list } = require('@vercel/blob');

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const igual = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const caminho = (login) => 'c/' + sha('rota-conta|' + login) + '.json';
const LIMITE_DADOS = 2.5 * 1024 * 1024;

async function ler(login) {
  const r = await get(caminho(login), { access: 'private', useCache: false });
  if (!r || !r.stream) return null;
  const txt = await new Response(r.stream).text();
  return JSON.parse(txt);
}
async function gravar(login, conta) {
  await put(caminho(login), JSON.stringify(conta), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 });
}
const loginOk = (l) => typeof l === 'string' && l.length >= 3 && l.length <= 90;
const hOk = (h) => typeof h === 'string' && /^[pf]:[A-Za-z0-9+/=]{20,}$/.test(h) || (typeof h === 'string' && /^f:[0-9a-f]{64}$/.test(h));

function achaSessao(conta, token) {
  if (typeof token !== 'string' || token.length < 20) return null;
  const t = sha(token);
  return (conta.sessoes || []).find((s) => igual(s.t, t)) || null;
}
function novaSessao(conta) {
  const token = crypto.randomBytes(32).toString('base64url');
  conta.sessoes = (conta.sessoes || []).filter((s) => Date.now() - s.em < 90 * 864e5).slice(-9);
  conta.sessoes.push({ t: sha(token), em: Date.now() });
  return token;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const fim = (code, obj) => { res.statusCode = code; res.end(JSON.stringify(obj)); };
  if (req.method === 'OPTIONS') return fim(204, {});
  if (req.method !== 'POST') return fim(405, { erro: 'Use POST.' });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return fim(503, { erro: 'Armazenamento não configurado.' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object') return fim(400, { erro: 'Pedido inválido.' });
  const login = typeof b.login === 'string' ? b.login.trim().toLowerCase() : '';
  try {
    if (b.acao === 'total') {
      let n = 0, cursor;
      do { const r = await list({ prefix: 'c/', limit: 1000, cursor }); n += r.blobs.length; cursor = r.hasMore ? r.cursor : null; } while (cursor && n < 200000);
      return fim(200, { total: n });
    }
    if (!loginOk(login)) return fim(400, { erro: 'Login inválido.' });

    if (b.acao === 'sal') {
      const c = await ler(login);
      if (!c) return fim(404, { erro: 'Usuário ou senha incorretos.' });
      return fim(200, { sal: c.sal, m: c.m || 'p' });
    }
    if (b.acao === 'criar') {
      if (!hOk(b.h) || typeof b.sal !== 'string' || b.sal.length < 8 || b.sal.length > 64) return fim(400, { erro: 'Dados inválidos.' });
      const nome = String(b.nome || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      if (nome.length < 2) return fim(400, { erro: 'Digite seu nome.' });
      if (await ler(login)) return fim(409, { erro: 'Já existe uma conta com esse login.' });
      const dados = b.dados && typeof b.dados === 'object' ? b.dados : null;
      if (dados && JSON.stringify(dados).length > LIMITE_DADOS) return fim(413, { erro: 'Dados grandes demais.' });
      const conta = { v: 1, login, nome, sal: b.sal, m: b.h.charAt(0), hs: sha('h|' + b.h), criado: Number(b.criado) > 0 ? Number(b.criado) : Date.now(), dados, atualizado: dados ? Number(b.atualizado) || Date.now() : 0, sessoes: [], falhas: 0, bloqueio: 0 };
      const token = novaSessao(conta);
      await gravar(login, conta);
      return fim(200, { token, nome: conta.nome, criado: conta.criado });
    }
    const conta = await ler(login);
    if (b.acao === 'entrar') {
      if (!conta || !hOk(b.h)) return fim(401, { erro: 'Usuário ou senha incorretos.' });
      if (conta.bloqueio && Date.now() < conta.bloqueio) return fim(429, { erro: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.' });
      if (!igual(conta.hs, sha('h|' + b.h))) {
        conta.falhas = (conta.falhas || 0) + 1;
        if (conta.falhas >= 8) { conta.bloqueio = Date.now() + 10 * 60 * 1000; conta.falhas = 0; }
        await gravar(login, conta);
        return fim(401, { erro: 'Usuário ou senha incorretos.' });
      }
      conta.falhas = 0; conta.bloqueio = 0;
      const token = novaSessao(conta);
      await gravar(login, conta);
      return fim(200, { token, nome: conta.nome, criado: conta.criado, dados: conta.dados || null, atualizado: conta.atualizado || 0 });
    }
    if (!conta || !achaSessao(conta, b.token)) return fim(401, { erro: 'Sessão expirada. Entre de novo.' });
    if (b.acao === 'ler') return fim(200, { dados: conta.dados || null, atualizado: conta.atualizado || 0 });
    if (b.acao === 'salvar') {
      if (!b.dados || typeof b.dados !== 'object') return fim(400, { erro: 'Dados inválidos.' });
      if (JSON.stringify(b.dados).length > LIMITE_DADOS) return fim(413, { erro: 'Dados grandes demais.' });
      const ts = Number(b.atualizado) || Date.now();
      if (ts < (conta.atualizado || 0)) return fim(200, { ok: false, dados: conta.dados, atualizado: conta.atualizado }); /* a nuvem já tem versão mais nova */
      conta.dados = b.dados; conta.atualizado = ts;
      if (typeof b.nome === 'string' && b.nome.trim().length >= 2) conta.nome = b.nome.replace(/\s+/g, ' ').trim().slice(0, 60);
      await gravar(login, conta);
      return fim(200, { ok: true, atualizado: ts });
    }
    if (b.acao === 'senha') {
      if (!hOk(b.hNovo) || typeof b.salNovo !== 'string' || b.salNovo.length < 8 || b.salNovo.length > 64) return fim(400, { erro: 'Dados inválidos.' });
      if (!hOk(b.h) || !igual(conta.hs, sha('h|' + b.h))) return fim(401, { erro: 'A senha atual está incorreta.' });
      conta.sal = b.salNovo; conta.m = b.hNovo.charAt(0); conta.hs = sha('h|' + b.hNovo);
      const atual = sha(b.token); conta.sessoes = (conta.sessoes || []).filter((s) => s.t === atual);
      await gravar(login, conta);
      return fim(200, { ok: true });
    }
    if (b.acao === 'sair') {
      const t = sha(b.token); conta.sessoes = (conta.sessoes || []).filter((s) => s.t !== t);
      await gravar(login, conta);
      return fim(200, { ok: true });
    }
    if (b.acao === 'excluir') {
      if (!hOk(b.h) || !igual(conta.hs, sha('h|' + b.h))) return fim(401, { erro: 'Senha incorreta.' });
      await del(caminho(login));
      return fim(200, { ok: true });
    }
    return fim(400, { erro: 'Ação desconhecida.' });
  } catch (e) {
    console.error('conta', b && b.acao, e && e.message);
    return fim(500, { erro: 'Erro no servidor. Tente de novo em instantes.' });
  }
};
