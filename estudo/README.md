# Rota do Concurso - Porto Velho/RO 2026

Sistema de estudo em HTML/JS puro (sem instalar nada) para o concurso da **SEMED** (Agente de Secretaria Escolar, banca IBGP, edital nº 24/2026). Serve de base para SEMUSA (IBGP) e acompanha IPAM (IBADE) e SESAU-RO (IDECAN) quando saírem os editais.

## Como abrir
- **No PC:** abra `estudo/index.html` no navegador (clique duplo).
- **No celular:** publique a pasta (GitHub Pages, Netlify, etc.) e abra o endereço; use "Adicionar à tela inicial". Depois da primeira visita funciona offline (service worker; exige `https` ou `localhost`).
- O progresso fica salvo no próprio aparelho. Para levar ao outro aparelho: *Mais → Ajustes → Exportar / Importar*.

## Contas (login por usuário)
Ao abrir o site, a pessoa **cria uma conta** (nome, senha e um login à escolha: **celular com DDD, e-mail ou nome de usuário**) ou **entra** na sua, digitando qualquer um dos três. O celular e o e-mail **não são verificados** (não há envio de código). Cada conta tem os seus próprios dados: cadastro, progresso, histórico de simulados, caderno de erros e revisões. Várias pessoas podem ter contas no mesmo aparelho, sem ver os dados umas das outras. Em *Minha conta*: sair, alterar senha e excluir a conta.

**Entrar ou criar conta (separados):** a tela inicial tem duas opções claras, **Entrar na minha conta** (para quem já tem) e **Criar conta (primeiro acesso)**, além de **Importar conta de outro aparelho**. A conta só é criada **uma vez**; depois a pessoa só faz login (e com "Manter conectado" nem isso, no mesmo aparelho). Para usar a mesma conta em outro celular/computador: em *Minha conta → Exportar minha conta* e, no outro aparelho, *Importar conta* na tela inicial (o arquivo traz o cadastro, a senha criptografada e todo o progresso).

> **Limite importante:** as contas ficam salvas **só no navegador do aparelho** (não há servidor). A mesma pessoa em outro celular/computador precisa criar outra conta (ou usar *Ajustes → Exportar/Importar*). A senha é guardada com hash (PBKDF2-SHA256 com sal), mas serve para separar usuários, não para proteger dados sensíveis, e não há recuperação de senha. Para login que acompanha a pessoa entre aparelhos é preciso um serviço de servidor (ex.: Firebase ou Supabase).
> Quem já usava o site antes: o progresso é adotado pela **primeira conta criada** no aparelho.

## Tempo de estudo, retomar e resumo
- **Cronômetro** (discreto, no cabeçalho): conta **só nas telas de estudo** (aulas, questões, simulados, revisão, resumo) e só conta com a página visível, com foco e com atividade. **Pausa na hora** ao sair da página, trocar de app, fechar o site ou ficar **3 minutos parado**. O tempo é guardado por dia, matéria e tópico. O tempo do **simulado** também fica parado nessas situações.
- **Continuar de onde parou:** o site lembra a aula (e a aba), as questões respondidas e o simulado em andamento. Ao entrar de novo, uma janela mostra o que a pessoa estava estudando, **o que ela já estudou até ali** (resumo pessoal: tópicos vistos, pontos principais, anotações, ponto de atenção e tempo) e deixa **continuar** de onde parou, **recomeçar a matéria** ou ir ao painel.
- **Resumo do que estudei** (menu Mais): por matéria, com o contexto para lembrar, o conteúdo de cada tópico visto, anotações e erros com a regra correta. Ao terminar a matéria aparece o aviso para ver o resumo completo.

## Área do dono, funções e permissões
Três funções: **Dono**, **Colaborador** e **Aluno** (padrão).
- **Dono:** só as contas cujo login é um dos e-mails autorizados (`data/admin-config.js`; os e-mails ficam apenas como **hash**, não em texto). Como o e-mail do login não é verificado, o dono também digita o **código secreto** (também só como hash) em `#/dono` na primeira vez em cada aparelho.
- **Colaborador:** liberado pelo dono; abre a área do dono sem o código, mas não gerencia pessoas.
- **Aluno:** estuda normalmente e não vê nada disso (quem abre `#/dono` só lê "restrita ao dono").

O dono, dentro da área, **adiciona pessoas** (cria conta com nome, login e senha inicial), define quem é aluno ou colaborador e remove contas. Quem quiser mudar o login para um e-mail (por exemplo para virar dono) usa *Minha conta → Alterar login*.

Mostra as contas **deste aparelho**: online, última entrada, tempo estudando (hoje, 7 dias, total), progresso, acertos, simulados e onde cada uma parou, com detalhes por usuário (gráfico de 14 dias, tempo por matéria e tópico, últimas visitas).

> **Limite importante:** o site não tem servidor. Cada conta existe só no navegador do aparelho onde foi criada, então o dono **não vê pessoas que usam outros celulares ou computadores**, e o código do dono é uma barreira só no navegador (impede o acesso casual, mas não é segurança de servidor). Para o dono enxergar todos os usuários de qualquer aparelho, é preciso ligar um serviço de servidor (por exemplo Firebase Authentication + Firestore): as contas e os resumos de atividade (já calculados pelo app) passariam a ser gravados lá, e a Área do dono leria de lá.

## Cadastro: concurso e nível
Antes de entrar, a pessoa se **cadastra**: nome, o(s) **concurso(s)** em que se inscreveu (**SEMED, SEMUSA, IPAM ou SESAU-RO**) e, dentro de cada um, o **nível que pagou** (fundamental, médio e/ou superior, conforme os níveis de cada concurso). Cada par concurso + nível é uma inscrição; quem tem mais de uma escolhe qual estudar ao entrar e alterna pelo concurso no topo da tela. Banca, data da prova e estrutura mudam conforme a inscrição ativa. Tópicos, questões, simulado e apostilas seguem o nível. O cadastro (em *Ajustes → Meu cadastro*) pode ser editado sem perder o progresso.

> O cadastro fica salvo só no aparelho (não há servidor nem login real) e o site não confere inscrição nem pagamento: vale o que a pessoa informar.
> Só o edital da SEMED foi lido (nível médio = estrutura confirmada). Situação dos concursos atualizada em 29/10/2026 (notícias): SEMED e SEMUSA com edital e inscrições até 11/11; IPAM com edital e inscrições de 03/11 a 07/12 (provas 21 e 28/02/2027); SESAU-RO com banca definida, sem edital confirmado. Estrutura da prova de SEMUSA, IPAM e SESAU-RO continua estimada.

Níveis:
- **Médio:** completo, com a estrutura da prova da SEMED (edital 24/2026): 27 tópicos.
- **Fundamental:** 17 tópicos básicos (sem secretaria escolar, LDB, redação oficial etc.). Estrutura da prova **estimada**.
- **Superior:** base do médio + redação discursiva + orientação para os Específicos do cargo (29 tópicos). Estrutura **estimada**; os Específicos dependem do Anexo IV do seu cargo.

## Foco na aprovação
Depois do cadastro tudo gira em torno de passar no nível escolhido:
- **Meta de aprovação:** nota mínima (50%, edital 24/2026 item 10.1) e uma meta pessoal com margem (padrão 70%, ajustável).
- **Diagnóstico e nota projetada:** o mini-simulado e as respostas alimentam uma projeção ponderada pelo número de questões de cada matéria.
- **Missão de hoje:** revisões, ponto de maior retorno, treino focado, erros abertos e meta diária de questões.
- **Onde estudar primeiro:** ordena os tópicos pelo peso na prova e por quanto falta para acertar.
- **Treino focado:** sorteia questões dos tópicos prioritários, dando mais chance às que você errou.
- A nota mínima não garante a vaga: depende da linha de corte e dos outros candidatos.

## O que tem
| Tela | Para quê |
|---|---|
| Painel | contagem regressiva das provas, rotina do dia, próxima aula, progresso por matéria |
| Trilha | 5 matérias, de 17 a 29 tópicos conforme o nível, cada um em 3 níveis (contexto, básico, aprofundado) |
| Aula | texto, links para **videoaulas no YouTube** e **PDFs resumidos no Google** (buscas prontas), seus próprios links, apostila em PDF, teste rápido, anotação de 3 linhas, conclusão por volta |
| Questões | 333 questões originais; ao responder, o site explica **cada alternativa**: por que a sua estava errada, por que a certa está certa e por que as outras não servem |
| Simulados | 50 questões / 3 h na distribuição da prova (10/10/10/15/5), ou mini de 20; correção por matéria e tópico com comentário de cada alternativa. O histórico guarda cada simulado: dá para **abrir de novo a correção** ou **refazer o mesmo** |
| Caderno de erros | entra sozinho ao errar; motivo (não sabia, confundi, desatenção) e a regra correta |
| Revisão | agenda automática em 1, 7 e 21 dias após concluir uma etapa |
| Cronograma | semanas 0 a 9 com checklist e datas |
| Edital | regras do corpo do edital nº 24/2026 e links oficiais |

## Apostilas em PDF
Em `pdf/` há, para cada nível (`apostila-<nivel>-<materia>.pdf`), uma apostila por matéria e uma completa (resumo em 3 camadas + exercícios + gabarito comentado). Para regerar depois de editar o conteúdo:

```
cd estudo
node tools/gerar-pdfs.js      # precisa de node + playwright + chromium
```
Em cada aula também há o botão "Salvar esta aula em PDF" (usa a impressão do navegador).

## Como editar o conteúdo
Tudo está em `data/*.js` (o campo `nv` de cada tópico define os níveis; veja `data/core.js` e `data/superior.js`): `M({...})` define a matéria e os tópicos; `Q(...)` define uma questão (veja `data/core.js`). Ao mudar arquivos, aumente a versão `CACHE` em `sw.js`.

## Limites conhecidos (leia)
- **Anexo IV não lido:** o PDF do edital obtido traz só o corpo; os conteúdos estão marcados como *provável* e o que depende de lei local aparece como **A CONFIRMAR NO EDITAL** (ex.: número da Lei Orgânica e do Estatuto dos Servidores de Porto Velho).
- Datas e valores vêm do edital e de reportagens de 10/10/2026; sempre confirmar no site da banca.
- O banco tem de 2 a 5 questões por tópico (meta do método: 20). *Atualidades* ainda não tem questões. Faltam as Voltas 2 e 3 em profundidade.
- Questões e textos foram escritos do zero; não copie provas de terceiros para cá.

## Contador de cadastros do site
A área do dono mostra **quantas pessoas se cadastraram no site inteiro**. É um contador externo gratuito (abacus.jasoncameron.dev): cada conta soma 1 uma única vez (contas antigas somam na próxima entrada). É aproximado, não mostra quem são e depende desse serviço estar no ar; sem internet mostra "indisponível agora".

## Concursos por categoria e Polícia Federal
- Menus suspensos de **Categoria, Banca realizadora e Cidade** (em cascata) filtram a lista de concursos e o cadastro.
- A tela **Concursos** (Mais → Concursos por categoria) lista os concursos em **Municipal** (SEMED, SEMUSA, IPAM), **Estadual** (SESAU-RO) e **Federal** (Polícia Federal), com banca, situação do edital, data da prova e botão para estudar cada nível. O cadastro também agrupa por categoria.
- **Polícia Federal (Cebraspe, nível superior)**: trilha própria (Português e Raciocínio Lógico comuns, mais Direito Constitucional, Administrativo, Penal, Processual Penal, Legislação Especial e Informática), 40 questões comentadas e apostilas `pdf/apostila-pf-*.pdf`. **A estrutura é estimada**: não saiu edital novo em fonte oficial (último: 2025). Conferir no edital.
- **SEMED, nível médio**: a retificação nº 27/2026 (09/10/2026) trouxe o Anexo IV de **Legislação** (Lei Orgânica, Lei 385/2010, Leis 360/2009 e 391/2010, Lei Brasileira de Inclusão, CF arts. 5º a 13 e 29 a 39, Lei 14.133/2021 e Lei 12.527/2011). Esses tópicos aparecem marcados como **confirmados no edital**; Português, Lógica, Gerais e Específicos continuam prováveis (o texto do Anexo IV não veio nos PDFs acessíveis).

## Estudo conforme a banca
Cada concurso usa o perfil da sua banca (`CONC.bancas` em `data/core.js`): **IBGP** (SEMED, SEMUSA), **IBADE** (IPAM), **IDECAN** (SESAU-RO) e **Cebraspe** (PF).
- A tela **Estilo da banca** (Mais → Estilo da banca) mostra formato, pontuação, como a banca cobra e a estratégia para acertar o máximo (marcar tudo, não zerar disciplina, quando chutar).
- Os **simulados** usam o ritmo da banca (minutos por questão) e a correção cita a regra da banca; na IBADE o resultado avisa se alguma disciplina foi zerada.
- Na **Cebraspe (PF)** as questões viram itens **Certo/Errado** no treino e no simulado, com pontuação **+1 / −1 / 0 (em branco)**, nota líquida e orientação de quando deixar em branco.
- As regras das bancas vêm de editais lidos e de notícias de 03/11/2026; confirme sempre no edital do seu cargo. A estrutura de IPAM, SEMUSA, SESAU-RO e PF continua estimada.

## Rascunho, calculadora e tira-dúvidas
- Em cada questão (treino e simulado) há um **rascunho com calculadora** (`+ − * / ( ) %`), que fica salvo por questão e não some ao trocar de alternativa.
- Em cada correção e na tela **Tire dúvidas** (Mais → Tire dúvidas) a pessoa escreve a pergunta: o site responde com um **glossário** (adjetivo, crase, porcentagem, conjuntos etc.) e com trechos das aulas. O site **não tem IA própria** (não há servidor); para uma explicação sob medida, os botões abrem o Claude ou o ChatGPT com a pergunta, a questão e as alternativas já preenchidas.

## Concursos previstos para sair (atualizado em 03/11/2026)
- A tela **Concursos por categoria** abre mostrando os **previstos para sair** (ainda sem edital); para ver também os com edital publicado ou inscrições abertas (SEMED, SEMUSA, IPAM), toque em *Limpar filtros*.
- **Federais previstos:** PF, PRF (511 a 533 vagas pedidas), Receita Federal (146 autorizadas), Banco Central (170), INSS, CGU, TCU, IBGE, ABIN (301 vagas pedidas), Banco do Nordeste (2027) e CNU 3 (2027).
- **Estaduais previstos (RO):** SESAU-RO (banca IDECAN), SEFIN-RO, MP-RO, TJ-RO, DPE-RO e DETRAN-RO (fontes divergem).
- **Municipais previstos:** Prefeitura de Vilhena (Agente de Trânsito, IBGP). Poucos municípios têm previsão confirmada: avise quais cidades quer acompanhar.
- Concursos que já aconteceram (PC-RO, Guarda Municipal de Porto Velho, Câmara de Candeias do Jamari, processo voluntário da PM-RO) foram retirados da lista.
- Cada concurso mostra a **situação do edital** e há filtros por categoria, situação, banca e cidade.
- **Trilhas:** `policial` (PF, PRF), `transito` (PRF, Vilhena, DETRAN-RO) e `base` (Português, Lógica, Constitucional, Administrativo e Informática, para os demais). Os Específicos de cada cargo ainda **não** estão no site.
- Quando a banca ainda não foi definida, o site treina no modelo provável (ex.: Cebraspe para PRF) e avisa.
- Tudo vem de notícias de 03/11/2026; confirme sempre no Diário Oficial e no site da banca.

## Atualização de 03/11/2026
- **Datas:** SEMED e SEMUSA com inscrições até 11/11 (16h), sem prorrogação noticiada; IPAM com inscrições abertas desde 03/11 até 07/12 (provas 21/02/2027 para médio e 28/02/2027 para superior); painel mostra a **contagem regressiva das inscrições**.
- **Previstos:** PRF (533 vagas aguardando autorização), Receita (17 propostas de banca; contratação até 30/12), INSS (8.501 técnico + 1.499 analista pedidos), SESAU-RO (locais previstos) atualizados.
- **LC nº 385/2010 (servidores de Porto Velho):** 3 tópicos novos de Legislação, feitos a partir do texto consolidado do SAPL da Câmara (vigência 21/05/2019), com 21 questões comentadas. O texto pode ter sido alterado depois: conferir.
- **Cartões de revisão relâmpago** (Mais → Cartões): 76 cartões curtos com repetição espaçada (1, 3, 7 e 14 dias).
- 260 questões comentadas no total.

## Atualização de 10/11/2026
- **SEMED e SEMUSA:** inscrições terminam em **11/11 às 16h**, sem prorrogação noticiada; o painel mostra "Termina amanhã" no penúltimo dia.
- **IPAM:** cargos de Técnico Autárquico (Administrativa e Informática; R$ 3.000) e Analista Autárquico (Direito, Gestão Financeira, Médico Perito, Serviço Social etc.; R$ 5.000); nova trilha própria (Português, Lógica, Constitucional, Administrativo, Informática e **Noções de Previdência e Seguridade**: seguridade social, RPPS, RGPS, assistência e saúde, 12 questões e 6 cartões). Conteúdo provável: o Anexo III do edital do IBADE não foi lido.
- **Receita:** a contratação da banca deve sair em novembro e o edital em dezembro (assessoria do órgão, 09/11). Bacen, PRF, INSS e SESAU-RO sem novidade.
- 272 questões comentadas.

## Atualização de 13/11/2026: estudo conforme o edital e a banca
- **SEMED e SEMUSA: inscrições PRORROGADAS até 16/11/2026, às 16h** (Prefeitura, 12/11). Cada concurso agora mostra a **data de inscrição** e o **link oficial** (cartões, painel e tela Edital).
- **IPAM (IBADE) com edital real lido** (Diário Oficial dos Municípios, 29/10/2026): a tela **Edital** traz estrutura e pesos (30 questões gerais de peso 1 e 50 específicas de peso 2: os Específicos são 77% dos 130 pontos), regras de eliminação (50% dos pontos, **zero em qualquer disciplina elimina**, posição de corte por cargo), regras do dia da prova, desempate, cronograma, **conteúdo oficial do Anexo III dos 15 cargos** com atalhos de busca e uma calculadora de meta nos Específicos.
- **Trilha do IPAM** alinhada ao edital: Português, Lógica, Informática (Windows/Office/Internet), Administração Pública (autarquias, LAI, LGPD), Constitucional/Administrativo e Previdência, com a **LC 404/2010** (texto consolidado do SAPL: segurados, dependentes, custeio, benefícios) e a LC 385/2010.
- **PF**: estrutura atualizada pelo edital de 2025 (120 itens: Bloco I 60, Bloco II Informática 36, Bloco III Contabilidade 24; +1/−1/0; mínimos 6, 3, 2 e 48 pontos). Matérias novas: Direitos Humanos (Lei 13.060, Havana, tortura) e Contabilidade Geral. O resultado do simulado da PF confere os mínimos por bloco.
- **Estratégia por banca**: missão do dia com tarefa da banca; alerta de disciplina zerada (IBADE); palavras-alerta nas alternativas; tempo por questão comparado com a meta da banca; aproveitamento dos itens marcados (Cebraspe).
- 314 questões comentadas e 93 cartões.

## Vercel e atualização de 30/11/2026
- O site também é publicado na **Vercel** (projeto `rota-do-concurso`, ligado a este repositório com a pasta `estudo` como raiz). Cada `push` na `main` gera uma nova versão sozinha. A configuração está em `estudo/vercel.json` (cabeçalhos de cache: arquivos do app sempre revalidados; PDFs com cache de 1 dia). O GitHub Pages continua funcionando.
- **SEMED e SEMUSA**: inscrições encerradas em 16/11/2026; prova da SEMED em **06/12/2026 às 9h15** e da SEMUSA em **13/12/2026**. O painel mostra a **reta final** (14 dias antes da prova) com a lista do que fazer.
- **IPAM**: inscrições **encerradas em 07/12/2026** (link no cartão e no painel); provas em 21/02/2027 (médio) e 28/02/2027 (superior). A tela Edital ganhou **prova discursiva** (critérios e causas de nota zero), **prova de títulos** (tabela de pontos) e **recursos**.
- Conteúdo novo do edital do IPAM: **contagem e probabilidade**, **estatística descritiva**, **colocação pronominal**, **conectivos e reescrita**, **hardware e Linux** (19 questões e 6 cartões).
- 333 questões comentadas e 99 cartões.

## Contas na nuvem (30/11/2026)

- A conta agora fica na nuvem: criou uma vez, entra com o mesmo login e senha em qualquer celular ou computador, e o progresso é sincronizado (vale o mais recente).
- API: `api/conta.js` (função Vercel) + Vercel Blob **privado** (`rota-contas`). A senha nunca é enviada: o navegador manda só o PBKDF2 e o servidor guarda o SHA-256 dele. Sessões usam token aleatório (guardado só em hash). 8 erros de senha = bloqueio de 10 min.
- Contas antigas (só no aparelho) sobem para a nuvem no próximo login com internet. Offline continua funcionando com a cópia local.
- Limites: sem recuperação de senha por e-mail/SMS; se dois aparelhos editarem ao mesmo tempo, vale o último a salvar. A cópia no GitHub Pages usa a API do endereço da Vercel.

## Atualização de 09/12/2026

- IPAM: inscrições encerradas (07/12); fase passa para "em andamento"; provas 21/02/2027 (médio) e 28/02/2027 (superior), conforme o edital.
- SEMED: prova aplicada em 06/12 (gabarito/recursos 07 a 09/12, segundo notícias). SEMUSA: prova em 13/12.
- Receita Federal (FGV, edital esperado em dezembro) e Banco Central (edital até 30/12, segundo notícias) atualizados. Datas vindas de notícias estão marcadas "a confirmar".

## Atualização de 10/12/2026

- IPAM: inscrições **prorrogadas** (de 07/12 para 16/12/2026, 23h59; boleto até 17/12 às 15h, segundo notícias; há aviso falando em 18/12, a confirmar no portal do IBADE). Fase volta para "Inscrições abertas"; provas inalteradas (21/02 e 28/02/2027).
