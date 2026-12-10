/* Estrutura de dados do sistema de estudo.
   Cada arquivo em data/ registra uma matéria (M) e suas questões (Q). */
window.CONC = { materias: [], questoes: [] };

/* Níveis de escolaridade. Cada tópico tem a lista nv de níveis em que aparece.
   Por padrão: médio e superior; os tópicos abaixo também entram no fundamental. */
CONC.niveis = [
  { id: 'fundamental', nome: 'Ensino Fundamental', desc: 'Cargos de nível fundamental (ex.: SEMUSA). Conteúdo básico: português, matemática, noções de legislação e atendimento.' },
  { id: 'medio', nome: 'Ensino Médio', desc: 'Cargos de nível médio e técnico (ex.: Agente de Secretaria Escolar da SEMED). Prova completa, com secretaria escolar.' },
  { id: 'superior', nome: 'Ensino Superior', desc: 'Cargos de nível superior. Mesma base do médio, mais redação discursiva e orientação para os Específicos do seu cargo.' }
];
var NV_FUND = ['portugues/interpretacao', 'portugues/classes', 'portugues/concordancia', 'portugues/pontuacao', 'portugues/ortografia',
  'logica/porcentagem', 'logica/sequencias', 'logica/conjuntos', 'legislacao/cf-art37', 'legislacao/servidores', 'legislacao/transparencia-etica',
  'especificos/atendimento', 'especificos/patrimonio-materiais', 'gerais/historia-ro', 'gerais/geografia-ro', 'gerais/economia-ro', 'gerais/atualidades'];

/* Concursos de Porto Velho/RO 2026 (atualizado em 29/10/2026 a partir de sites de notícias e preparatórios; confirmar sempre no edital oficial da banca).
   niveis = níveis de escolaridade oferecidos; prova = data/hora (null se ainda sem data oficial). */
CONC.concursos = [
  { id: 'semed', link: 'https://www.ibgpconcursos.com.br', inscTxt: 'Inscrições encerradas em 16/11/2026. PROVA JÁ APLICADA em 06/12/2026. Gabarito preliminar e recursos (de 07 a 09/12, segundo notícias): confira no site do IBGP.', fase: 'andamento', cidade: 'Porto Velho/RO', esfera: 'municipal', nome: 'SEMED', completo: 'Prefeitura de Porto Velho - Educação (SEMED)', banca: 'IBGP', niveis: ['medio', 'superior'], prova: '2026-12-06T09:15:00-04:00',
    status: 'Edital nº 24/2026, retificado pelo Edital nº 27/2026: 430 vagas (165 imediatas + 265 cadastro de reserva), médio e superior. INSCRIÇÕES ENCERRADAS em 16/11/2026 (após prorrogação). PROVA OBJETIVA APLICADA no domingo, 06/12/2026 (9h15, horário de Rondônia, 3 horas). Próximos passos, segundo notícias (a CONFIRMAR no site do IBGP): gabarito preliminar em 06/12, recursos de 07 a 09/12, depois gabarito definitivo e resultado. Compare o seu gabarito com o oficial e use o caderno de erros para revisar os assuntos que errou.', busca: 'https://www.ibgpconcursos.com.br' },
  { id: 'semusa', link: 'https://www.ibgpconcursos.com.br', inscTxt: 'Inscrições encerradas em 16/11/2026. PROVA no domingo 13/12/2026: confira o local e o horário no site do IBGP (lista de candidatos).', fase: 'andamento', cidade: 'Porto Velho/RO', esfera: 'municipal', nome: 'SEMUSA', completo: 'Prefeitura de Porto Velho - Saúde (SEMUSA)', banca: 'IBGP', niveis: ['fundamental', 'medio', 'superior'], prova: '2026-12-13T14:45:00-04:00',
    status: 'Edital nº 25/2026, com retificações: 2.248 vagas (641 imediatas + 1.607 cadastro de reserva), fundamental, médio/técnico e superior. INSCRIÇÕES ENCERRADAS em 16/11/2026 (após prorrogação). PROVA OBJETIVA: domingo, 13/12/2026, preferencialmente em Porto Velho; segundo notícias, nível superior de manhã (9h15 às 12h15) e fundamental, médio e técnico à tarde (14h45 às 17h45). Confirme horário e local no site do IBGP.', busca: 'https://www.ibgpconcursos.com.br' },
  { id: 'ipam', link: 'https://www.ibade.org.br', edital: 'ipam', inscTxt: 'PRORROGADAS (eram até 07/12): inscrições até 16/12/2026, 23h59 (horário de Rondônia), segundo notícias; boleto até 17/12 às 15h. Há aviso de prazo até 18/12: CONFIRME a data final no portal do IBADE e, na dúvida, pague o boleto antes. Provas em 21/02/2027 (médio) e 28/02/2027 (superior).', trilhas: ['base', 'previdencia'], inscIni: '2026-11-03T10:00:00-04:00', inscFim: '2026-12-16T23:59:00-04:00', provaNivel: { medio: '2027-02-21', superior: '2027-02-28' }, fase: 'abertas', cidade: 'Porto Velho/RO', esfera: 'municipal', nome: 'IPAM', completo: 'Instituto de Previdência dos Servidores de Porto Velho (IPAM)', banca: 'IBADE', niveis: ['medio', 'superior'], prova: '2027-02-21',
    status: 'Edital IPAM nº 01/2026 (Diário Oficial dos Municípios, 29/10/2026), banca IBADE: 71 vagas imediatas (34 de nível médio e 37 de superior) mais cadastro de reserva. Nível médio: Técnico Autárquico (Administrativa e Informática), R$ 3.000. Nível superior: Analista Autárquico em 13 áreas (Direito, Gestão Financeira, Médico Perito, Serviço Social, Contábeis, Atuariais, TI, Auditores e outras), R$ 5.000. INSCRIÇÕES PRORROGADAS: o prazo de 07/12 foi estendido, por recomendação da 6ª Promotoria de Justiça, para 16/12/2026 às 23h59 (horário de Rondônia), com boleto até 17/12 às 15h, segundo notícias (algumas fontes falam em 18/12: a CONFIRMAR no portal do IBADE; o cronograma das provas permanece inalterado). Taxas R$ 105 (médio) e R$ 140 (superior); inscrição só pela internet, no site do IBADE. PROVAS: 21/02/2027 (nível médio) e 28/02/2027 (nível superior, com discursiva e títulos). Confira no site do IBADE o edital retificado, a confirmação da inscrição e, depois, os locais de prova.', busca: 'https://www.google.com/search?q=concurso+IPAM+Porto+Velho+2026+IBADE+edital' ,
    /* estrutura segundo notícias (a CONFIRMAR NO EDITAL): 80 questões, 30 gerais e 50 específicas do cargo; aqui só as 30 gerais (Português 10, Lógica 5, Informática 5, Administração Pública/Ética 5, Legislação previdenciária 5) */
    dist: { q: { portugues: 10, logica: 5, 'pf-info': 5, 'pf-adm': 5, previdencia: 5 }, confirmada: true, parcial: 'Estrutura das 30 questões gerais confirmada no edital (item 11.5). As 50 questões específicas do seu cargo (77% dos pontos) não estão no site: estude-as pelo conteúdo do Anexo III, na tela Edital.' } },
  { id: 'sesau', link: 'https://www.idecan.org.br', inscTxt: 'Ainda não abertas: sem edital publicado até 13/11/2026.', fase: 'previsto', cidade: 'Rondônia (estado)', esfera: 'estadual', nome: 'SESAU-RO', completo: 'Secretaria de Estado da Saúde de Rondônia (SESAU)', banca: 'IDECAN', niveis: ['medio', 'superior'], prova: null,
    status: 'Banca IDECAN definida (Diário Oficial de 20/08/2026; uma notícia antiga citava o IDCAP, que não prevaleceu). Projeto prevê cerca de 2.395 vagas de nível médio, técnico e superior; locais previstos: Porto Velho, Ariquemes, Buritis, Cacoal, Extrema, Ji-Paraná, São Francisco do Guaporé e Vilhena. Até 10/11/2026 não achei confirmação de edital publicado nem de inscrições. Níveis e datas A CONFIRMAR.', busca: 'https://www.google.com/search?q=concurso+SESAU+RO+2026+IDECAN+edital' },
  { id: 'pf', link: 'https://www.cebraspe.org.br', edital: 'pf', inscTxt: 'Sem edital novo. O último concurso teve inscrições de 26/05 a 17/06/2025 (referência).', fase: 'previsto', trilhas: ['policial'], blocos: [{ nome: 'Bloco I (conhecimentos básicos, 60 itens)', mats: ['portugues', 'logica', 'pf-adm', 'pf-const', 'pf-penal', 'pf-proc', 'pf-dh', 'pf-leis'], min: 6 }, { nome: 'Bloco II (Informática, 36 itens)', mats: ['pf-info'], min: 3 }, { nome: 'Bloco III (conhecimentos específicos, 24 itens)', mats: ['pf-contab'], min: 2 }], totalMin: 48, cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'Polícia Federal', completo: 'Polícia Federal - cargos policiais (Agente, Escrivão e Papiloscopista)', banca: 'Cebraspe', niveis: ['superior'], prova: null,
    status: 'Último concurso: edital de 2025 (1.000 vagas: 630 agente, 160 escrivão, 21 papiloscopista, 120 delegado e 69 perito), banca Cebraspe, inscrições de 26/05 a 17/06/2025, taxa de R$ 180 para agente, escrivão e papiloscopista, provas em 27/07/2025. Novo edital: ainda não confirmado em fonte oficial (sites falam em cerca de 1.500 vagas, sem confirmação). Conteúdo e nº de itens A CONFIRMAR NO EDITAL.', busca: 'https://www.cebraspe.org.br',
    /* estrutura ESTIMADA (não li edital): número de questões por matéria */
    dist: { q: { portugues: 12, logica: 3, 'pf-adm': 9, 'pf-const': 9, 'pf-penal': 9, 'pf-proc': 6, 'pf-dh': 6, 'pf-leis': 6, 'pf-info': 36, 'pf-contab': 24 }, confirmada: false, parcial: 'Baseada no edital da PF de 2025 (120 itens: Bloco I 60, Bloco II 36 e Bloco III 24). A divisão dentro do Bloco I é estimada. O edital novo pode mudar.' } },
  /* ---- Federais previstos ---- */
  { id: 'prf', link: 'https://www.gov.br/prf/pt-br', edital: 'pf', editalRef: true, inscTxt: 'Ainda não abertas: sem edital nem autorização até 13/11/2026.', fase: 'previsto', trilhas: ['policial', 'transito'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'PRF', completo: 'Polícia Rodoviária Federal (Policial Rodoviário Federal; Administrativo)', banca: 'A definir', modelo: 'Cebraspe', niveis: ['superior'], prova: null,
    status: 'Edital ainda não publicado (10/11/2026). O pedido de 533 vagas (policial e administrativo; outros sites falam em 511 ou 269 só de policial) segue aguardando autorização do governo federal; sem banca. Historicamente a prova foi do Cebraspe, por isso o treino usa o modelo Certo/Errado. Validade do concurso de 2021 citada até 21/12/2026. Datas e conteúdo A CONFIRMAR NO EDITAL.', busca: 'https://www.google.com/search?q=concurso+PRF+2026+edital',
    dist: { q: { portugues: 15, logica: 10, 'pf-info': 5, 'pf-const': 10, 'pf-adm': 10, 'pf-penal': 10, 'pf-proc': 10, 'pf-leis': 5, 'pf-dh': 5, 'prf-transito': 15 }, confirmada: false } },
  { id: 'receita', link: 'https://www.gov.br/receitafederal/pt-br', inscTxt: 'Ainda não abertas: FGV deve publicar o edital ainda em dezembro de 2026 (prazo da autorização: cerca de 03/01/2027).', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'Receita Federal', completo: 'Receita Federal: Auditor-Fiscal e Analista-Tributário', banca: 'A definir', niveis: ['superior'], prova: null,
    status: 'Autorizado com 146 vagas (116 Analista-Tributário e 30 Auditor-Fiscal), segundo notícias. Autorização por portaria do MGI (julho de 2026), com 6 meses para o edital. A FGV aparece como banca e, segundo notícias de 03/12/2026, a FGV disse que o edital deve sair ainda em dezembro (sem data oficial; confirme no site da Receita e da FGV). Os Específicos do cargo (Direito Tributário, Contabilidade etc.) ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+Receita+Federal+2026+edital',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 10, 'pf-adm': 10 }, confirmada: false } },
  { id: 'bacen', link: 'https://www.bcb.gov.br', inscTxt: 'Ainda não abertas: segundo notícias, o site do BC indica edital até 30/12/2026 (prazo da autorização: cerca de 03/01/2027).', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'Banco Central', completo: 'Banco Central do Brasil (Auditor, Técnico e Procurador)', banca: 'A definir', modelo: 'Cebraspe', niveis: ['medio', 'superior'], prova: null,
    status: 'Autorizado com 170 vagas (cerca de 100 Auditor, 50 Técnico e 20 Procurador), por portaria do MGI de 03/07/2026, segundo notícias. Prazo para publicar o edital: cerca de 03/01/2027. Banca ainda sem confirmação até 10/11/2026 (o Cebraspe é a escolha usual). Os Específicos do cargo ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+Banco+Central+2026+edital',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 10, 'pf-adm': 10 }, confirmada: false } },
  { id: 'inss', link: 'https://www.gov.br/inss/pt-br', inscTxt: 'Ainda não abertas (sem edital confirmado).', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'INSS', completo: 'Instituto Nacional do Seguro Social (Técnico e Analista do Seguro Social)', banca: 'A definir', modelo: 'Cebraspe', niveis: ['medio', 'superior'], prova: null,
    status: 'Pedido de até 10.000 vagas (8.501 de técnico e 1.499 de analista), sem autorização confirmada na maioria das fontes; banca a definir (um site cita Cebraspe). Um site diz que o edital já saiu (1.000 vagas, prova em 27/11/2026), mas as outras fontes não confirmam: conferir no site do Cebraspe e do INSS. Os Específicos (Direito Previdenciário etc.) ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+INSS+2026+edital',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 10, 'pf-adm': 10 }, confirmada: false } },
  { id: 'cgu', link: 'https://www.gov.br/cgu/pt-br', inscTxt: 'Ainda não abertas: edital esperado até dezembro de 2026.', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'CGU', completo: 'Controladoria-Geral da União (Auditor Federal de Finanças e Controle)', banca: 'Cebraspe', niveis: ['superior'], prova: null,
    status: '60 vagas autorizadas; edital esperado até dezembro de 2026. Uma fonte aponta o Cebraspe como banca; uma fonte diz que as inscrições já estariam abertas, o que as outras não confirmam: conferir no site do Cebraspe. Os Específicos do cargo ainda não estão neste site.', busca: 'https://www.cebraspe.org.br',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 10, 'pf-adm': 10 }, confirmada: false } },
  { id: 'tcu', link: 'https://portal.tcu.gov.br', inscTxt: 'Ainda não abertas (sem edital confirmado).', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'TCU', completo: 'Tribunal de Contas da União (Auditor Federal de Controle Externo)', banca: 'A definir', modelo: 'Cebraspe', niveis: ['superior'], prova: null,
    status: 'Concurso anunciado para 2026 com 100 vagas de Auditor Federal de Controle Externo (área geral), segundo notícias. Banca e datas A CONFIRMAR. Os Específicos do cargo ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+TCU+2026+edital',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 10, 'pf-adm': 10 }, confirmada: false } },
  { id: 'ibge', link: 'https://www.ibge.gov.br', inscTxt: 'Ainda não abertas (previsão para 2027).', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'IBGE', completo: 'IBGE (Agente e Supervisor de Pesquisa)', banca: 'A definir', niveis: ['medio'], prova: null,
    status: 'Para 2027, uma fonte fala em 325 vagas de Agente e Supervisor de Pesquisa; outra diz que ainda não há autorização. Banca e datas A CONFIRMAR.', busca: 'https://www.google.com/search?q=concurso+IBGE+2027+edital',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 5, 'pf-adm': 5 }, confirmada: false } },
  /* ---- Estaduais (Rondônia) ---- */
  { id: 'sefin', link: 'https://www.sefin.ro.gov.br', inscTxt: 'Ainda não abertas (sem edital confirmado).', fase: 'previsto', trilhas: ['base'], cidade: 'Rondônia (estado)', esfera: 'estadual', nome: 'SEFIN-RO', completo: 'Secretaria de Estado de Finanças de Rondônia (Auditor Fiscal e outros)', banca: 'A definir', niveis: ['superior'], prova: null,
    status: 'O sindicato dos auditores fala em novo concurso, mas as fontes não confirmam edital nem banca. A CONFIRMAR. Os Específicos do cargo (Tributário, Contabilidade) ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+SEFIN+RO+2026',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 10, 'pf-adm': 10 }, confirmada: false } },
  /* ---- Municipais ---- */
  { id: 'vilhena', link: 'https://www.vilhena.ro.gov.br', inscTxt: 'Sem inscrições abertas. Agregadores citam concurso de Vilhena com prova em 01/11/2026 e 30 vagas (a CONFIRMAR no site da prefeitura/IBGP).', fase: 'previsto', trilhas: ['base', 'transito'], cidade: 'Vilhena/RO', esfera: 'municipal', nome: 'Prefeitura de Vilhena', completo: 'Prefeitura de Vilhena: Agente de Trânsito', banca: 'IBGP', niveis: ['medio'], prova: null,
    status: 'Banca IBGP definida para o concurso de Agente de Trânsito, segundo notícias; edital não confirmado. Uma fonte cita edital nº 2/2026 com 30 vagas, sem confirmação. A trilha traz as matérias comuns e o Código de Trânsito.', busca: 'https://www.ibgpconcursos.com.br',
    dist: { q: { portugues: 15, logica: 10, 'pf-info': 5, 'pf-const': 5, 'pf-adm': 5, 'prf-transito': 20 }, confirmada: false } },
  { id: 'abin', link: 'https://www.gov.br/abin/pt-br', inscTxt: 'Ainda não abertas (sem autorização confirmada).', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'ABIN', completo: 'Agência Brasileira de Inteligência (cargos de nível superior)', banca: 'A definir', niveis: ['superior'], prova: null,
    status: 'Pedido de 301 vagas de nível superior encaminhado ao MGI, sem autorização confirmada (notícias). Banca e datas A CONFIRMAR NO EDITAL. Os Específicos do cargo ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+ABIN+2026+edital',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 10, 'pf-adm': 10 }, confirmada: false } },
  { id: 'bnb', link: 'https://www.bnb.gov.br', inscTxt: 'Ainda não abertas (previsão para 2027).', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'Banco do Nordeste', completo: 'Banco do Nordeste do Brasil (nível médio)', banca: 'A definir', niveis: ['medio'], prova: null,
    status: 'Novo concurso previsto para 2027, com cerca de 400 vagas de nível médio, segundo uma fonte. Sem edital, banca nem data. Os Específicos (conhecimentos bancários) ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+Banco+do+Nordeste+2027',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 5, 'pf-adm': 5 }, confirmada: false } },
  { id: 'cnu', link: 'https://www.gov.br/gestao/pt-br', inscTxt: 'Ainda não abertas (previsão para 2027).', fase: 'previsto', trilhas: ['base'], cidade: 'Brasil (nacional)', esfera: 'federal', nome: 'CNU 3', completo: 'Concurso Nacional Unificado (3ª edição)', banca: 'A definir', niveis: ['medio', 'superior'], prova: null,
    status: 'Expectativa do governo para 2027, sem autorização, edital, banca ou vagas confirmados (notícias). A prova comum costuma reunir conhecimentos gerais e específicos por bloco: A CONFIRMAR NO EDITAL.', busca: 'https://www.google.com/search?q=CNU+3+concurso+nacional+unificado+2027',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 5, 'pf-adm': 5 }, confirmada: false } },
  { id: 'mpro', link: 'https://www.mpro.mp.br', inscTxt: 'Ainda não abertas (depende de autorização).', fase: 'previsto', trilhas: ['base'], cidade: 'Rondônia (estado)', esfera: 'estadual', nome: 'MP-RO', completo: 'Ministério Público de Rondônia (servidores)', banca: 'A definir', niveis: ['medio', 'superior'], prova: null,
    status: 'Há reserva de vagas no Plano Plurianual 2025-2027, mas o concurso ainda depende de autorização (notícias). Comissão, banca e datas não confirmadas. Os Específicos do cargo ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+MP+RO+2026',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 5, 'pf-adm': 5 }, confirmada: false } },
  { id: 'tjro', link: 'https://www.tjro.jus.br', inscTxt: 'Ainda não abertas (sem edital confirmado).', fase: 'previsto', trilhas: ['base'], cidade: 'Rondônia (estado)', esfera: 'estadual', nome: 'TJ-RO', completo: 'Tribunal de Justiça de Rondônia (Técnico e Analista Judiciário)', banca: 'A definir', niveis: ['medio', 'superior'], prova: null,
    status: 'Está entre os concursos previstos no Plano Plurianual 2025-2027; sem edital, banca ou data confirmados (notícias). Os Específicos do cargo ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+TJ+RO+2026',
    dist: { q: { portugues: 20, logica: 10, 'pf-info': 10, 'pf-const': 5, 'pf-adm': 5 }, confirmada: false } },
  { id: 'dpero', link: 'https://defensoria.ro.def.br', inscTxt: 'Ainda não abertas (banca a definir).', fase: 'previsto', trilhas: ['base'], cidade: 'Rondônia (estado)', esfera: 'estadual', nome: 'DPE-RO', completo: 'Defensoria Pública de Rondônia (Defensor Público Substituto, VI concurso)', banca: 'A definir', niveis: ['superior'], prova: null,
    status: 'Comissão formada e banca ainda a definir; salário inicial citado de R$ 28.581,00 (notícias). Edital sem confirmação. As matérias jurídicas do cargo ainda não estão neste site.', busca: 'https://www.google.com/search?q=concurso+DPE+RO+defensor+2026',
    dist: { q: { portugues: 15, logica: 5, 'pf-const': 20, 'pf-adm': 15 }, confirmada: false } },
  { id: 'detranro', link: 'https://detran.ro.gov.br', inscTxt: 'Ainda não abertas (fontes divergem).', fase: 'previsto', trilhas: ['base', 'transito'], cidade: 'Rondônia (estado)', esfera: 'estadual', nome: 'DETRAN-RO', completo: 'Departamento Estadual de Trânsito de Rondônia', banca: 'A definir', niveis: ['medio', 'superior'], prova: null,
    status: 'As fontes divergem: uma fala em comissão formada para o próximo concurso; outra, de abril de 2026, diz que o órgão informou não haver previsão (último edital em 2014). A CONFIRMAR. A trilha traz as matérias comuns e o Código de Trânsito.', busca: 'https://www.google.com/search?q=concurso+DETRAN+RO',
    dist: { q: { portugues: 15, logica: 10, 'pf-info': 5, 'pf-const': 5, 'pf-adm': 5, 'prf-transito': 20 }, confirmada: false } }
];

/* Situação do edital (usada no filtro e nos cartões) */
CONC.fases = [
  { id: 'abertas', nome: 'Inscrições abertas' },
  { id: 'publicado', nome: 'Edital publicado' },
  { id: 'previsto', nome: 'Previsto (sem edital)' },
  { id: 'andamento', nome: 'Em andamento (prova/resultado)' }
];

/* Categorias (esferas) para organizar a lista de concursos */
CONC.esferas = [
  { id: 'municipal', nome: 'Municipal', icone: '🏙️' },
  { id: 'estadual', nome: 'Estadual', icone: '🏛️' },
  { id: 'federal', nome: 'Federal', icone: '🇧🇷' }
];

/* M: registra uma matéria com seus tópicos */
function M(mat) {
  mat.topicos.forEach(function (t) {
    if (!t.nv) t.nv = NV_FUND.indexOf(mat.id + '/' + t.id) >= 0 ? ['fundamental', 'medio', 'superior'] : ['medio', 'superior'];
  });
  CONC.materias.push(mat);
}

/* Q: registra uma questão original
   m = id da matéria, t = id do tópico, n = nível (1 fácil, 2 médio, 3 difícil)
   alts = 5 alternativas, g = índice do gabarito (0 a 4), e = explicação */
var __qc = {};
function Q(m, t, n, enun, alts, g, e) {
  var k = m + '-' + t;
  __qc[k] = (__qc[k] || 0) + 1;
  CONC.questoes.push({ id: k + '-' + __qc[k], m: m, t: t, n: n, q: enun, a: alts, g: g, e: e });
}

/* X: comentário de cada alternativa (A a E) de uma questão, pelo id da questão.
   Aparece na correção: por que a alternativa certa está certa e por que cada uma das outras não serve. */
CONC.x = {};
function X(id, arr) { CONC.x[id] = arr; }

/* Datas (fonte: Edital nº 24/2026 SEMED e notícias de 29/10/2026; conferir no edital oficial) */
CONC.provas = [
  { id: 'semed', nome: 'SEMED (IBGP)', data: '2026-12-06T09:15:00-04:00' },
  { id: 'semusa', nome: 'SEMUSA (IBGP)', data: '2026-12-13T14:45:00-04:00' }
];

/* Distribuição por nível. Médio = prova SEMED Agente de Secretaria Escolar (edital 24/2026, confirmada).
   Fundamental e superior: ESTIMATIVA, pois não li os editais desses cargos (A CONFIRMAR NO EDITAL). */
CONC.dist = {
  medio: { q: { portugues: 10, logica: 10, legislacao: 10, especificos: 15, gerais: 5 }, confirmada: true },
  fundamental: { q: { portugues: 10, logica: 10, legislacao: 5, especificos: 5, gerais: 5 }, confirmada: false },
  superior: { q: { portugues: 10, logica: 10, legislacao: 10, especificos: 15, gerais: 5 }, confirmada: false }
};

/* Perfil de cada banca: como a prova é montada e como pontuar. Fontes: editais lidos e notícias de 03/11/2026; confirme sempre no edital do concurso.
   formato: 'm5' = múltipla escolha com 5 alternativas; 'ce' = itens Certo/Errado.
   minQ = minutos por questão usados no simulado; liq = true se o erro desconta ponto. */
CONC.bancas = {
  'A definir': { nome: 'A definir', formato: 'm5', liq: false, minQ: 3.6, tipo: 'Banca ainda não definida. Até sair o edital, o site treina no modelo genérico de múltipla escolha com 5 alternativas (ou no modelo indicado no cartão do concurso).',
    nota: 'Regras de pontuação, nota mínima e eliminação: A CONFIRMAR NO EDITAL quando sair.',
    estilo: ['Sem banca definida, o estilo exato é desconhecido.', 'As matérias comuns (Português, Raciocínio Lógico, Informática, Constitucional e Administrativo) costumam cair em qualquer banca.', 'Quando a banca for escolhida, estude as provas anteriores dela.'],
    estrategia: ['Estude já as matérias comuns: elas valem em qualquer banca.', 'Treine questões de interpretação e leitura atenta.', 'Acompanhe o Diário Oficial e o site do órgão para saber a banca.', 'Quando o edital sair, ajuste o treino ao formato e às regras da banca.'] },
  IBGP: { nome: 'IBGP', formato: 'm5', liq: false, minQ: 3.6, tipo: 'Múltipla escolha, 5 alternativas, 1 correta (Edital SEMED 24/2026). Sem desconto por erro previsto no corpo do edital.',
    nota: 'Aprovação: no mínimo 50% do total de pontos (SEMED, item 10.1).',
    estilo: ['Enunciados diretos e curtos, mas com bastante leitura ao longo da prova.', 'Alternativas que mudam por uma palavra (sempre, nunca, apenas, somente): leia a palavra, não só a ideia.', 'Nível moderado: cobra conceito e aplicação, mais que decoreba.', 'Cada matéria tem peso: Específicos (15) e Português, Lógica e Legislação (10 cada) decidem a nota.'],
    estrategia: ['Sem desconto por erro: <b>nunca deixe em branco</b>. Se não souber, elimine e chute.', 'Faça primeiro Português e Específicos (mais pontos por minuto), deixe Raciocínio Lógico longo para o fim.', 'Reserve 15 minutos para passar tudo para a Folha de Respostas e conferir; rasura ou 2 marcações anulam.', 'Ritmo de 3,6 min por questão (50 questões em 3 h).'] },
  IBADE: { nome: 'IBADE', formato: 'm5', liq: false, minQ: 3, tipo: 'Múltipla escolha, 5 alternativas, 1 correta. No edital do IPAM (2026): 80 questões em 4 horas, 130 pontos; as 30 questões gerais valem 1 ponto e as 50 específicas valem 2 pontos (os Específicos são 77% da nota).',
    nota: 'Eliminação (edital IPAM, item 11.6): menos de 50% dos pontos da objetiva, OU zero em qualquer disciplina, OU ficar fora do posicionamento do cargo. Sem desconto por erro previsto no edital.',
    estilo: ['Prova longa (80 questões em 4 h): resistência importa; o tempo inclui o preenchimento do Cartão de Respostas.', 'Metade da prova (50 questões, peso 2) é Conhecimentos Específicos do seu cargo: é onde está a nota.', 'Disciplinas gerais de 5 questões: errar tudo numa delas zera a disciplina e ELIMINA.', 'A legislação citada no edital é cobrada com as atualizações vigentes até a data de publicação do edital.', 'Cartão de Respostas: marcação dupla, em branco, emenda ou rasura vale zero; falta do TIPO DE PROVA elimina.'],
    estrategia: ['<b>Nunca zere uma disciplina:</b> garanta ao menos 1 acerto em cada uma, inclusive nas de 5 questões.', 'Sem desconto por erro: marque todas as questões, mesmo no chute.', 'Distribua o tempo: cerca de 3 minutos por questão; faça primeiro os Específicos (peso 2) se for sua força.', 'Treine em blocos de 80 questões em 4 horas para criar resistência.', 'Passe as respostas ao cartão com caneta esferográfica transparente, de preferência preta, e confira o TIPO DE PROVA.'] },
  IDECAN: { nome: 'IDECAN', formato: 'm5', liq: false, minQ: 3.6, tipo: 'Múltipla escolha, em geral 5 alternativas e 1 correta (fontes de preparação). Sem nota negativa por erro, em geral.',
    nota: 'A nota mínima e as regras de eliminação vêm do edital de cada concurso: A CONFIRMAR NO EDITAL.',
    estilo: ['Cobra interpretação e leitura atenta; textos longos em Português.', 'Dificuldade média a alta em grandes concursos.', 'Mistura enunciados curtos e longos conforme o concurso.', 'Gosta de alternativas parecidas que testam detalhe do texto ou da lei.'],
    estrategia: ['Em geral não há desconto por erro: marque todas, mas confirme no edital.', 'Treine leitura de textos longos com cronômetro.', 'Estude a lei seca e depois resolva questões para fixar detalhes.', 'Ritmo de cerca de 3,6 min por questão (ajuste ao edital).'] },
  Cebraspe: { nome: 'Cebraspe', formato: 'ce', liq: true, minQ: 2.25, tipo: 'Itens Certo ou Errado (PF 2025: 120 itens). Segundo notícias sobre o edital, cada item certo vale +1, errado −1 e em branco 0: <b>um erro anula um acerto</b>.',
    nota: 'Em provas da PF há também notas mínimas por bloco e nota total mínima; os números exatos dependem do edital: A CONFIRMAR NO EDITAL.',
    estilo: ['Cada item é uma afirmação: você julga Certo ou Errado.', 'Itens com "sempre", "nunca", "somente", "todos" costumam estar errados; trocar uma palavra muda o sentido.', 'Cobra texto da lei, súmulas e jurisprudência dos tribunais superiores.', 'Pegadinhas de detalhe: números, prazos, penas e exceções.'],
    estrategia: ['<b>Chute só com mais de 50% de confiança.</b> Se a dúvida for 50 a 50, o esperado é zero: deixe em branco.', 'Marque primeiro o que sabe com segurança; volte aos duvidosos.', 'Leia o item inteiro: a pegadinha costuma estar numa palavra.', 'Treine muito: o acerto líquido (certos − errados) é o que conta.'] }
};
