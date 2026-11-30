/* Conteúdo extra alinhado ao Anexo III do edital do IPAM (IBADE): contagem e probabilidade, estatística básica,
   colocação pronominal, conectivos e reescrita, hardware e Linux. Usa PFT (pf.js), QX (extra.js) e Cd (cards.js). */
(function () {
  function mat(id) { return CONC.materias.filter(function (m) { return m.id === id; })[0]; }
  function addComum(mid, t, so) { t.pf = true; if (so) t.so = so; else delete t.so; mat(mid).topicos.push(t); }

  addComum('logica', PFT('probabilidade-contagem', 'Contagem e probabilidade', 'análise combinatória princípio fundamental da contagem arranjo combinação permutação probabilidade complementar união independentes concursos',
    'O edital do IPAM (nível médio e superior) pede princípios de contagem, arranjos, combinações e probabilidade. São poucas fórmulas, e o segredo é saber se a ordem importa.',
    ['<b>Princípio fundamental da contagem:</b> se uma tarefa tem etapas com m e n possibilidades, o total é m × n.',
     '<b>Fatorial:</b> n! = n × (n−1) × ... × 1 (0! = 1). <b>Permutação</b> de n elementos: n!.',
     '<b>Arranjo A(n,p)</b> = n! ÷ (n−p)!: a <b>ordem importa</b> (presidente e vice). <b>Combinação C(n,p)</b> = n! ÷ [p! × (n−p)!]: a <b>ordem não importa</b> (comissão).',
     '<b>Probabilidade</b> = casos favoráveis ÷ casos possíveis (espaço amostral equiprovável). Varia de 0 a 1.',
     '<b>Complementar:</b> P(não A) = 1 − P(A). <b>União:</b> P(A ou B) = P(A) + P(B) − P(A e B).'],
    ['<b>Eventos independentes:</b> P(A e B) = P(A) × P(B) (ex.: dois lançamentos de moeda).',
     '<b>Probabilidade condicional:</b> P(A|B) = P(A e B) ÷ P(B).',
     '<b>Permutação com repetição:</b> n! ÷ (a! × b! × ...). Ex.: anagramas de BANANA = 6! ÷ (3! × 2!) = 60.',
     '<b>Dica de prova:</b> pergunte-se "trocar a ordem muda o resultado?". Se sim, arranjo; se não, combinação.',
     'Em "pelo menos um", costuma ser mais simples usar o complementar: 1 − P(nenhum).']));
  addComum('logica', PFT('estatistica-basica', 'Estatística descritiva: média, mediana, moda e dispersão', 'estatística descritiva média aritmética mediana moda amplitude variância desvio padrão tabelas gráficos concursos',
    'Leitura de tabelas e gráficos e as medidas de posição aparecem em todo concurso, inclusive no IPAM.',
    ['<b>Média aritmética:</b> soma dos valores ÷ quantidade. <b>Média ponderada:</b> cada valor é multiplicado pelo seu peso; divide-se pela soma dos pesos.',
     '<b>Mediana:</b> valor central dos dados <b>ordenados</b>; se a quantidade for par, é a média dos dois centrais.',
     '<b>Moda:</b> valor que mais se repete (pode haver mais de uma ou nenhuma).',
     '<b>Amplitude:</b> maior valor − menor valor.',
     '<b>Variância e desvio padrão</b> medem a dispersão em torno da média; o desvio padrão é a raiz quadrada da variância.'],
    ['A média sofre influência de valores extremos; a <b>mediana não</b>.',
     'Somar uma constante a todos os valores soma a mesma constante à média, mas <b>não altera</b> o desvio padrão. Multiplicar por k multiplica média e desvio por k.',
     '<b>Frequência relativa</b> = frequência absoluta ÷ total (em %, soma 100%).',
     'Em gráficos, desconfie de escalas que não começam em zero: elas exageram diferenças.',
     'Variação percentual = (valor novo − valor antigo) ÷ valor antigo.']));
  addComum('portugues', PFT('colocacao-pronominal', 'Colocação pronominal: próclise, ênclise e mesóclise', 'colocação pronominal próclise ênclise mesóclise palavras atrativas pronomes oblíquos átonos gramática concursos',
    'A colocação do pronome átono (me, te, se, o, a, lhe, nos) está nos editais do IPAM e da PF. A regra mais cobrada é: o que "atrai" o pronome.',
    ['<b>Próclise</b> (pronome antes do verbo): com palavras atrativas: negação (não, nunca, ninguém), advérbios sem pausa (já, sempre, ainda), pronomes relativos e indefinidos (que, quem, alguém, tudo), conjunções subordinativas (se, quando, porque) e em orações optativas (Deus o abençoe).',
     '<b>Ênclise</b> (depois do verbo, com hífen): é a regra geral no início de frase e quando não há atrativo: "Entreguei-lhe o documento". Também com verbo no imperativo afirmativo: "Faça-o agora".',
     '<b>Mesóclise</b> (no meio do verbo): só no futuro do presente e do pretérito, quando o verbo inicia a frase sem atrativo: "Entregar-lhe-ei o documento", "Dar-me-ia".',
     '<b>Nunca se começa frase com pronome oblíquo átono</b> na norma-padrão ("Me dê" é coloquial; o correto é "Dê-me").',
     'Com <b>particípio</b>, não se usa ênclise: "tinha-o visto" (errado: "tinha visto-o").'],
    ['Com locução verbal, o pronome vai após o auxiliar (ênclise) ou antes dele (próclise) se houver atrativo; com infinitivo/gerúndio, pode ir depois deles: "Vou entregá-lo" ou "Vou lhe entregar".',
     'Atrativos fortes: <b>não</b> (Não se esqueça), <b>pronome relativo</b> (O livro que me emprestou), <b>conjunção</b> (Quando o vi).',
     'Cuidado com "se" apassivador: "Vendem-se casas" (ênclise, sem atrativo) / "Não se vendem casas" (próclise por causa do "não").',
     'Vírgula depois do sujeito ou adjunto adverbial deslocado costuma "quebrar" o atrativo: "Ontem, entreguei-lhe" (ênclise).',
     'A banca costuma cobrar a <b>reescrita</b> correta de uma frase trocando o termo por pronome: confira sempre o atrativo.']));
  addComum('portugues', PFT('conectivos-reescrita', 'Conectivos, relações de sentido e reescrita de frases', 'conectivos conjunções relações de sentido reescrita equivalência oposição concessão causa conclusão finalidade condição proporção concursos',
    'A reescrita "preservando o sentido" está no edital do IPAM e é muito cobrada: tudo se resume a reconhecer a relação lógica entre as ideias.',
    ['<b>Oposição (adversativas):</b> mas, porém, contudo, todavia, entretanto, no entanto.',
     '<b>Concessão:</b> embora, ainda que, mesmo que, apesar de, conquanto: algo que poderia impedir, mas não impediu.',
     '<b>Causa:</b> porque, pois, já que, visto que, como (no início da frase), uma vez que. <b>Consequência:</b> de modo que, tanto que, tão... que.',
     '<b>Conclusão:</b> logo, portanto, por isso, assim, então. <b>Explicação:</b> pois (depois do verbo), porque, que.',
     '<b>Finalidade:</b> para que, a fim de que, para. <b>Condição:</b> se, caso, desde que, contanto que, a menos que.'],
    ['<b>Conformidade:</b> conforme, segundo, consoante. <b>Proporção:</b> à medida que, à proporção que. <b>Tempo:</b> quando, enquanto, assim que, logo que, depois que.',
     '"<b>Embora</b> chovesse, saiu" equivale a "Choveu, <b>mas</b> saiu": troque concessiva por adversativa sem alterar o sentido.',
     '"<b>Se não</b>" (condição + negação) é diferente de "<b>senão</b>" (do contrário, a não ser).',
     'Transformar voz ativa em passiva mantém o sentido: "A banca corrigiu a prova" = "A prova foi corrigida pela banca".',
     '<b>Pegadinha:</b> trocar "pois" explicativo por conclusivo muda o sentido; "pois" depois do verbo é conclusivo ("Estudou, deve, pois, passar"), no início é explicativo.']));
  addComum('pf-info', PFT('hardware-linux', 'Hardware, software e noções de Linux', 'hardware software memória ram rom armazenamento periféricos entrada saída linux comandos ls cd cp mv rm chmod sudo concursos',
    'Informática Básica no edital do IPAM inclui conceitos de hardware, software, periféricos, armazenamento e noções de Linux.',
    ['<b>Hardware</b> é a parte física; <b>software</b> é a parte lógica (programas). <b>Firmware</b> é software gravado no hardware.',
     '<b>Memória RAM:</b> volátil (apaga ao desligar), guarda o que está em uso. <b>ROM:</b> não volátil, guarda o firmware. <b>Armazenamento:</b> HD, SSD (mais rápido), pen drive, cartão de memória: não voláteis.',
     '<b>Periféricos de entrada:</b> teclado, mouse, scanner, microfone, webcam. <b>De saída:</b> monitor, impressora, caixas de som. <b>Mistos:</b> tela sensível ao toque, multifuncional.',
     '<b>Unidades:</b> 1 byte = 8 bits; 1 KB = 1.024 bytes; depois MB, GB e TB (cada um 1.024 vezes o anterior).',
     '<b>Linux:</b> sistema operacional livre; o <b>kernel</b> é o núcleo; as <b>distribuições</b> (Ubuntu, Debian, Fedora) reúnem kernel e programas.'],
    ['<b>Comandos básicos:</b> <b>ls</b> lista arquivos; <b>cd</b> muda de pasta; <b>pwd</b> mostra a pasta atual; <b>mkdir</b> cria pasta; <b>cp</b> copia; <b>mv</b> move ou renomeia; <b>rm</b> remove; <b>chmod</b> altera permissões; <b>sudo</b> executa como administrador.',
     'No Linux, os nomes de arquivos <b>diferenciam maiúsculas de minúsculas</b> (Arquivo.txt ≠ arquivo.txt) e a raiz do sistema é <b>/</b>.',
     '<b>Software livre</b> permite usar, estudar, copiar e modificar o código; não significa necessariamente gratuito.',
     '<b>Processador (CPU)</b> executa as instruções; sua velocidade é medida em GHz; a <b>placa-mãe</b> liga todos os componentes.',
     '<b>Sistema operacional</b> gerencia hardware e programas (Windows, Linux, Android); <b>drivers</b> permitem que ele reconheça um periférico.']), ['policial', 'base']);
})();

QX('logica', 'probabilidade-contagem', 1, 'De quantas maneiras 5 pessoas podem formar uma fila?',
  ['25', '60', '100', '120', '720'], 3,
  'Permutação: 5! = 5 × 4 × 3 × 2 × 1 = 120.',
  ['É 5 × 5, que não é o caso.', 'É A(5,3).', 'Não é o resultado.', 'Correta: 5! = 120.', 'É 6!.']);
QX('logica', 'probabilidade-contagem', 2, 'Quantas comissões de 2 pessoas podem ser formadas com 5 candidatos?',
  ['5', '10', '20', '25', '120'], 1,
  'Combinação (a ordem não importa): C(5,2) = 10.',
  ['Não é o resultado.', 'Correta: C(5,2) = 5×4 ÷ 2 = 10.', 'É o arranjo A(5,2), em que a ordem importa.', 'É 5 × 5.', 'É 5!.']);
QX('logica', 'probabilidade-contagem', 2, 'De 5 candidatos, quantas formas existem de escolher um presidente e um vice (cargos distintos)?',
  ['10', '15', '20', '25', '60'], 2,
  'Arranjo: A(5,2) = 5 × 4 = 20.',
  ['É a combinação, que ignora a ordem.', 'Não é o resultado.', 'Correta.', 'Seria permitir a mesma pessoa nos dois cargos.', 'É A(5,3).']);
QX('logica', 'probabilidade-contagem', 1, 'Ao lançar um dado comum, a probabilidade de sair um número par é:',
  ['1/6', '1/3', '1/2', '2/3', '5/6'], 2,
  'Favoráveis: 2, 4 e 6 (3 casos) em 6 possíveis = 1/2.',
  ['Seria um único resultado.', 'Seriam 2 casos.', 'Correta.', 'Seriam 4 casos.', 'Seriam 5 casos.']);
QX('logica', 'probabilidade-contagem', 2, 'Ao lançar dois dados, a probabilidade de a soma ser 7 é:',
  ['1/12', '1/9', '1/6', '1/4', '1/3'], 2,
  'Há 6 combinações que somam 7 em 36: 6/36 = 1/6.',
  ['Seriam 3 casos.', 'Seriam 4 casos.', 'Correta: 6/36 = 1/6.', 'Seriam 9 casos.', 'Seriam 12 casos.']);
QX('logica', 'probabilidade-contagem', 2, 'Ao lançar uma moeda duas vezes, a probabilidade de saírem duas caras é:',
  ['1/8', '1/4', '1/3', '1/2', '3/4'], 1,
  'Eventos independentes: 1/2 × 1/2 = 1/4.',
  ['Seria 3 lançamentos.', 'Correta.', 'Não é o resultado.', 'É a probabilidade de uma cara em um lançamento.', 'É a probabilidade de pelo menos uma cara.']);
QX('logica', 'estatistica-basica', 1, 'A média aritmética dos valores 4, 6, 8, 10 e 12 é:',
  ['6', '7', '8', '9', '10'], 2,
  '40 ÷ 5 = 8.',
  ['Erro de conta.', 'Erro de conta.', 'Correta.', 'Erro de conta.', 'Erro de conta.']);
QX('logica', 'estatistica-basica', 2, 'A mediana dos valores 3, 7, 9 e 15 é:',
  ['7', '8', '9', '10,5', '8,5'], 1,
  'Quantidade par: média dos dois centrais, (7 + 9) ÷ 2 = 8.',
  ['É um dos valores centrais, não a média deles.', 'Correta.', 'É o outro valor central.', 'Não é o resultado.', 'É a média aritmética dos quatro valores (34 ÷ 4 = 8,5), não a mediana.']);
QX('logica', 'estatistica-basica', 1, 'Na série 2, 3, 3, 5, 7, 3, 8, a moda é:',
  ['2', '3', '5', '7', '8'], 1,
  'O 3 aparece três vezes.',
  ['Aparece uma vez.', 'Correta.', 'Aparece uma vez.', 'Aparece uma vez.', 'Aparece uma vez.']);
QX('portugues', 'colocacao-pronominal', 1, 'Assinale a frase com a colocação pronominal correta, segundo a norma-padrão:',
  ['Me entregue o documento.', 'Entregue-me o documento.', 'Entregue me o documento.', 'Me entregue-o documento.', 'Entregue o documento-me.'], 1,
  'Não se inicia frase com pronome átono: ênclise no imperativo afirmativo.',
  ['Começa a frase com pronome átono (coloquial).', 'Correta.', 'Falta o hífen.', 'Construção inexistente.', 'Pronome mal posicionado.']);
QX('portugues', 'colocacao-pronominal', 2, 'Em "Ninguém ___ avisou do prazo", o pronome deve ser colocado:',
  ['ênclise: avisou-me', 'próclise: me avisou, pois "ninguém" é palavra atrativa', 'mesóclise: avisou-me-á', 'tanto faz', 'depois do substantivo'], 1,
  'Pronome indefinido (ninguém) atrai o pronome átono: próclise.',
  ['Há palavra atrativa; a ênclise não é a regra.', 'Correta.', 'Mesóclise só no futuro.', 'A norma-padrão exige a próclise.', 'Não se aplica.']);
QX('portugues', 'colocacao-pronominal', 2, 'A mesóclise é usada, na norma-padrão, quando o verbo:',
  ['está no passado e inicia a frase', 'está no futuro do presente ou do pretérito e inicia a frase sem palavra atrativa', 'está no imperativo negativo', 'está no particípio', 'está no gerúndio sempre'], 1,
  'Exemplos: "Entregar-lhe-ei", "Dar-me-ia".',
  ['Passado simples não admite mesóclise.', 'Correta.', 'Imperativo negativo pede próclise.', 'Particípio não admite ênclise nem mesóclise.', 'Gerúndio admite ênclise ou próclise.']);
QX('portugues', 'conectivos-reescrita', 1, 'Em "Embora estudasse muito, não passou", a conjunção "embora" expressa:',
  ['causa', 'concessão', 'conclusão', 'finalidade', 'condição'], 1,
  'Embora: concessão (algo que poderia impedir, mas não impediu).',
  ['Causa seria "porque".', 'Correta.', 'Conclusão seria "portanto".', 'Finalidade seria "para que".', 'Condição seria "se".']);
QX('portugues', 'conectivos-reescrita', 2, 'A frase "Embora chovesse, ele saiu" pode ser reescrita, sem alterar o sentido, como:',
  ['Choveu, portanto ele saiu.', 'Choveu, mas ele saiu.', 'Ele saiu porque chovia.', 'Se chovesse, ele sairia.', 'Ele saiu para que chovesse.'], 1,
  'Concessiva equivale a adversativa: "mas".',
  ['"Portanto" é conclusivo.', 'Correta.', 'Inverte a relação para causa.', 'Troca por condição.', 'Troca por finalidade.']);
QX('portugues', 'conectivos-reescrita', 2, 'A conjunção "pois", em "Estude, pois a prova está próxima", tem valor:',
  ['conclusivo', 'explicativo', 'concessivo', 'temporal', 'comparativo'], 1,
  'No início da oração, explica a ordem anterior.',
  ['Conclusivo é o "pois" depois do verbo.', 'Correta.', 'Concessão seria "embora".', 'Tempo seria "quando".', 'Comparação seria "como".']);
QX('pf-info', 'hardware-linux', 1, 'A memória que perde o conteúdo quando o computador é desligado é a:',
  ['ROM', 'RAM', 'SSD', 'HD', 'pen drive'], 1,
  'RAM é volátil.',
  ['ROM é não volátil.', 'Correta.', 'SSD guarda dados mesmo desligado.', 'HD guarda dados mesmo desligado.', 'Pen drive guarda dados mesmo desconectado.']);
QX('pf-info', 'hardware-linux', 2, 'Entre os dispositivos abaixo, é periférico de SAÍDA:',
  ['teclado', 'mouse', 'scanner', 'impressora', 'microfone'], 3,
  'Impressora entrega informação ao usuário.',
  ['É de entrada.', 'É de entrada.', 'É de entrada.', 'Correta.', 'É de entrada.']);
QX('pf-info', 'hardware-linux', 2, 'No Linux, o comando que lista os arquivos de uma pasta é:',
  ['cd', 'ls', 'rm', 'mv', 'chmod'], 1,
  'ls = list.',
  ['Muda de pasta.', 'Correta.', 'Remove.', 'Move ou renomeia.', 'Altera permissões.']);
QX('pf-info', 'hardware-linux', 2, 'Sobre o Linux, é correto afirmar que:',
  ['é um software proprietário da Microsoft', 'os nomes de arquivos diferenciam maiúsculas de minúsculas', 'não possui distribuições', 'só funciona em celulares', 'o kernel é o editor de textos'], 1,
  'Arquivo.txt e arquivo.txt são nomes diferentes.',
  ['É livre, não da Microsoft.', 'Correta.', 'Tem muitas distribuições (Ubuntu, Debian).', 'Funciona em computadores, servidores e outros dispositivos.', 'O kernel é o núcleo do sistema.']);

if (typeof Cd === 'function') {
  Cd('logica', 'probabilidade-contagem', 'Arranjo x combinação?', 'Arranjo: a ordem importa, A(n,p) = n!/(n−p)!. Combinação: a ordem não importa, C(n,p) = n!/[p!(n−p)!].');
  Cd('logica', 'probabilidade-contagem', 'Probabilidade: complementar e união?', 'P(não A) = 1 − P(A). P(A ou B) = P(A) + P(B) − P(A e B). Independentes: P(A e B) = P(A) × P(B).');
  Cd('logica', 'estatistica-basica', 'Média, mediana e moda?', 'Média: soma ÷ quantidade. Mediana: valor central dos dados ordenados (par: média dos dois centrais). Moda: o que mais se repete.');
  Cd('portugues', 'colocacao-pronominal', 'Próclise, ênclise e mesóclise?', 'Próclise com atrativos (não, relativos, indefinidos, conjunções subordinativas); ênclise no início de frase e no imperativo afirmativo; mesóclise só no futuro do presente e do pretérito.');
  Cd('portugues', 'conectivos-reescrita', 'Relações de sentido dos conectivos?', 'Oposição: mas, porém, contudo. Concessão: embora, ainda que. Causa: porque, já que. Conclusão: logo, portanto. Finalidade: para que. Condição: se, caso.');
  Cd('pf-info', 'hardware-linux', 'Hardware e Linux em 1 minuto?', 'RAM é volátil; ROM, SSD e HD não. ls lista, cd muda de pasta, cp copia, mv move, rm remove, chmod altera permissões. Linux diferencia maiúsculas de minúsculas.');
}
