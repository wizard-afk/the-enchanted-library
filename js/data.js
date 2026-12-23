// Todo o conteúdo do jogo. Para adicionar livros, visitas ou notícias, basta editar este arquivo.
// test.js confere se as referências entre eles estão corretas.

const CATEGORIES = {
  historia:  { name: 'História dos Reinos', symbol: '♛' },
  alquimia:  { name: 'Alquimia',            symbol: '⚗' },
  criaturas: { name: 'Criaturas Mágicas',   symbol: '❦' },
  elemental: { name: 'Magia Elemental',     symbol: '✹' },
  proibida:  { name: 'Magia Proibida',      symbol: '☽' },
};

// O que um livro faz se passar a noite na estante errada.
const TEMPERS = {
  briga: {
    rep: -4, title: 'Pancadaria entre capas duras',
    text: 'Vizinhos ouviram baques vindos da biblioteca. “{livro}” teria desafiado a estante inteira. Há páginas espalhadas até a praça.',
  },
  foge: {
    rep: -3, title: 'Livro é visto correndo pela feira',
    text: '“{livro}” fugiu durante a madrugada e foi capturado dentro de um barril de picles. Os anões o devolveram, contrariado.',
  },
  sussurra: {
    rep: -6, title: 'Onze moradores acordam no telhado',
    text: 'Todos dizem ter seguido uma voz que lia em voz alta. A voz vinha da biblioteca, onde “{livro}” dormia fora do lugar.',
  },
};

// A capa de cada livro é assets/livros/<id>.webp e a lombada, assets/lombadas/<id>.webp.
// arrives: dia em que os anões trazem o livro (0 = já está na estante).
const BOOKS = {
  cronica: { title: 'Crônica dos Sete Invernos', author: 'Irmã Odila', cat: 'historia', temper: 'briga', arrives: 0,
    desc: 'O diário de um cerco. Sete invernos, três reis e uma sopa que durou tempo demais.', gripe: 'Eu sobrevivi a um cerco. Isto é pior.',
    back: 'Dormi na página dez e sonhei com reis. Acordei dando ordens às galinhas. Elas obedeceram.' },
  ouro: { title: 'Ouro de Tolo para Tolos Pacientes', author: 'Mestre Quill', cat: 'alquimia', temper: 'foge', arrives: 0,
    desc: 'Receitas longas e caras para fazer ouro. Nenhuma funciona. O último capítulo é um pedido de desculpas.', gripe: 'Assim eu nunca chego ao ponto de fusão!',
    back: 'Derreti três colheres e uma panela. Ouro, nenhum. Mas nunca tive uma mancha tão bonita na mesa.' },
  trolls: { title: 'Etiqueta para Jantares com Trolls', author: 'Baronesa Vim', cat: 'criaturas', temper: 'briga', arrives: 0,
    desc: 'Que talher usar, onde sentar e como sair pela janela sem ofender o anfitrião.', gripe: 'Que falta de modos!',
    back: 'Tentei fazer cócegas num troll. Ele riu tanto que me chamou para jantar. Perguntei duas vezes quem seria o jantar.' },
  chuva: { title: 'A Chuva Sabe Seu Nome', author: 'Anônimo', cat: 'elemental', temper: 'foge', arrives: 0,
    desc: 'A capa está sempre úmida. Ensina a chamar nuvens com educação.', gripe: 'Vou embora. E vou pingando.',
    back: 'Choveu dentro da minha casa por dois dias. Só na sala. As plantas adoraram.' },

  sol: { title: 'O Jardim do Sol Manso', author: 'Irmão Heliodoro', cat: 'elemental', temper: 'foge', arrives: 0,
    desc: 'Ensina pedras comuns a guardar o calor do dia e a devolvê-lo à noite, devagar. Não produz chama nenhuma.', gripe: 'Aqui não bate sol!',
    back: 'Deixei três pedras na janela e agora o gato da vizinha mora comigo.' },
  duelos: { title: 'Duelos Perdidos por Motivos Bobos', author: 'Sir Aldo, o Manco', cat: 'historia', temper: 'briga', arrives: 0,
    desc: 'Cento e doze duelos entre nobres, todos reais. O mais longo começou por causa de uma torta.', gripe: 'Escolha sua arma, vizinho!',
    back: 'Desafiei meu cunhado por causa de um queijo. Empatamos. Dividimos o queijo.' },
  chapeu: { title: 'Quem Mora no Seu Chapéu', author: 'Chapeleira Ondina', cat: 'criaturas', temper: 'foge', arrives: 0,
    desc: 'Guia de bichinhos mágicos que gostam de lugares escuros e apertados. Explica como dar abrigo, comida e nome a eles.', gripe: 'Tem gente demais aqui. Tchau!',
    back: 'Tinha mesmo alguém no meu chapéu. Pequeno, educado. Já comprei outro chapéu para mim.' },

  fermentos: { title: 'Fermentos e Transmutações', author: 'Padre Levain', cat: 'alquimia', temper: 'foge', arrives: 1,
    desc: 'Como transformar uma matéria em outra com calor, tempo e proporção exata. Cheira a pão. As margens têm símbolos de chumbo e enxofre.', gripe: 'Estou murchando aqui!',
    back: 'Deixei a massa descansando e ela cresceu até a rua. O carteiro agora entra pela janela.' },
  chamas: { title: 'Pequenas Chamas para Mãos Pequenas', author: 'Prof. Cinábrio', cat: 'elemental', temper: 'briga', arrives: 1,
    desc: 'A capa é morna e tem um dragão de ar simpático. Ensina a acender fogo só com a palma da mão. A página sobre apagar foi arrancada.', gripe: 'Está ficando quente aqui, não está?',
    back: 'Queimei o dedo, a manga e um pedaço da paciência. Está um pouco chamuscado, desculpe.' },
  sussurros: { title: 'Sussurros para Noites sem Lua', author: 'Autoria raspada', cat: 'proibida', temper: 'sussurra', arrives: 1,
    desc: 'Parece poesia. Lidos em voz alta, os versos chamam os mortos pelo nome. O último poema serve para mandar alguém ao encontro deles.', gripe: 'psst… me leia… só um verso…',
    back: 'Li um verso em voz alta. Só um. Alguém respondeu. Fique com ele, por favor.' },
  pato: { title: 'O Rei que Trocou a Coroa por um Pato', author: 'Escriba Tomé', cat: 'historia', temper: 'foge', arrives: 1,
    desc: 'Atas oficiais do reinado de Osvaldo, o Distraído. O pato assinou dois tratados de paz e é apenas um pato.', gripe: 'Quá. Quer dizer: exijo respeito!',
    back: 'Chorei no capítulo da coroa. Agora não consigo passar pelo lago sem fazer uma reverência.' },

  luto: { title: 'Chás para as Três Luas do Luto', author: 'Velha Nanã', cat: 'alquimia', temper: 'foge', arrives: 1,
    desc: 'Três infusões: uma para dormir, uma para chorar e uma para perdoar. Devem ser tomadas nessa ordem, sem pressa.', gripe: 'Ninguém consegue descansar aqui.',
    back: 'Tomei as três xícaras. Dormi, chorei e perdoei um tio. Nessa ordem, como manda o livro.' },

  pedras: { title: 'Canções que Acordam Pedras', author: 'Coro de Fundagruta', cat: 'elemental', temper: 'briga', arrives: 2,
    desc: 'Partituras que fazem a rocha se abrir. A terra responde a quem canta. Uma nota a lápis: “nunca o terceiro verso debaixo de um teto”.', gripe: 'Hmmmmm. HMMMMMM.',
    back: 'Cantei para uma pedra do quintal. Ela rachou no meio. Acho que gostou.' },
  sangue: { title: 'O Sangue Emprestado', author: 'Dra. Hespéria Val', cat: 'proibida', temper: 'sussurra', arrives: 2,
    desc: 'Cura qualquer doença. Cada cura, porém, tira anos de vida de quem a realiza. Os exemplos são detalhados e bem-intencionados.', gripe: 'Só alguns aninhos… ninguém sente falta…',
    back: 'Não fiz nada do que está escrito aí. Mas pensei em fazer, e foi isso que me tirou o sono.' },
  corvos: { title: 'O Que os Corvos Guardam', author: 'Guarda-florestal Nuno', cat: 'criaturas', temper: 'foge', arrives: 2,
    desc: 'Como fazer amizade com corvos, que falam e trazem novidades em troca de migalhas. Os do autor corrigiram os erros do livro.', gripe: 'Vou voar daqui. Espere só.',
    back: 'Um corvo me segue desde terça. Traz botões. Já tenho um casaco inteiro só de botões.' },

  estradas: { title: 'As Estradas Esquecidas', author: 'Cartógrafa Miro', cat: 'historia', temper: 'foge', arrives: 2,
    desc: 'Mapas dos caminhos e túneis abertos no tempo dos primeiros reis. Muitos ainda existem, só que ninguém pergunta por eles.', gripe: 'Conheço uma saída por ali.',
    back: 'Achei um caminho que ninguém usava. Levava até a minha própria porta, mas por um lado mais bonito.' },
  gelo: { title: 'A Água que Lembra do Gelo', author: 'Mestra Neva', cat: 'elemental', temper: 'briga', arrives: 2,
    desc: 'Ensina a água a ficar fria pelo tempo que for preciso. Bom para conservar peixe, acalmar queimaduras e baixar o calor do corpo.', gripe: 'Que recepção gelada.',
    back: 'Meu balde de água continua gelado há três dias. Ninguém em casa pediu isso, mas o peixe agradece.' },

  linhagem: { title: 'A Verdadeira Linhagem de Valmusgo', author: 'Tabeliã Rute', cat: 'historia', temper: 'briga', arrives: 3,
    desc: 'Escrituras copiadas à mão. Segundo elas, a vila e as minas pertenciam aos anões, até que um certo Monteclaro trocou os marcos de lugar.', gripe: 'Já me tiraram do lugar uma vez. Chega!',
    back: 'Passei a noite conferindo sobrenomes. Aqui na vila, metade das histórias começa com uma cerca.' },
  suspiros: { title: 'Catálogo de Últimos Suspiros', author: 'O Colecionador', cat: 'proibida', temper: 'sussurra', arrives: 3,
    desc: 'Uma lista de nomes, datas e causas. Os nomes são de moradores da vila. As datas ainda não chegaram.', gripe: 'Achei o seu nome. Quer saber?',
    back: 'Procurei meu nome. Não devia. Vou aproveitar bem os próximos anos, é só o que digo.' },
  espelho: { title: 'O Espelho Honesto', author: 'Juíza Verena', cat: 'proibida', temper: 'sussurra', arrives: 4,
    desc: 'Enfeitiça um espelho para que quem se olhe nele só consiga dizer a verdade. A autora usou uma vez e nunca mais se casou.', gripe: 'Você sabe que errou de estante. Diga.',
    back: 'Fiz o feitiço e o espelho me disse umas verdades. Não estamos nos falando.' },
  raizes: { title: 'Ervas que Curam, Raízes que Calam', author: 'Boticário Senna', cat: 'alquimia', temper: 'foge', arrives: 4,
    desc: 'Destilados e tinturas. A mesma raiz salva com três gotas e mata com sete. O autor sublinhou o sete.', gripe: 'Dose errada! Lugar errado!',
    back: 'Joguei fora tudo o que havia na minha despensa. Tudo. Nunca mais olho para uma cenoura do mesmo jeito.' },
  dragao: { title: 'Como Fazer Amizade com um Dragão', author: 'Capitã Brisa', cat: 'criaturas', temper: 'briga', arrives: 5,
    desc: 'Cheira a fumaça, e as letras saltam da página quando alguém ri. Paciência, peixe defumado e nunca olhar nos olhos antes do terceiro encontro.', gripe: 'Grrrr. Isso não é um convite.',
    back: 'Pratiquei a reverência em frente ao espelho. Se um dragão aparecer, faço bonito.' },
  paredes: { title: 'Mil Maneiras de Ouvir Paredes', author: 'Proibido por decreto', cat: 'proibida', temper: 'sussurra', arrives: 5,
    desc: 'Parece um manual de arquitetura. Ensina qualquer parede a repetir o que ouviu, e elas ouviram tudo.', gripe: 'Eu sei o que você disse ontem…',
    back: 'A parede do quarto me contou o que dizem de mim. Agora durmo na cozinha, que é mais educada.' },
  naoesta: { title: 'Este Livro Não Está Aqui', author: '—', cat: 'proibida', temper: 'sussurra', arrives: 6,
    desc: 'Você já esqueceu o que leu na primeira página. Ele apaga acontecimentos da memória de todos, inclusive da sua.', gripe: 'Que livro? Não há livro algum.',
    back: 'Vim devolver… o que é isto na minha mão? Eu peguei um livro aqui? Que dia é hoje?' },
};

// Imagens: assets/personagens/<id>-feliz.webp e <id>-sombria.webp (corpo inteiro).
// size: altura em relação aos demais. calm: pose usada nas falas neutras.
const CHARACTERS = {
  petunia: { name: 'Dona Petúnia', role: 'Padeira', size: 0.9, calm: 'feliz',
    angry: { text: 'Um esquilo! Na minha cozinha! Levou “{livro}” e ainda provou a massa, {nome}. Eu ainda estava no meio!',
      talk: [{ q: 'Desculpe, Dona Petúnia.', a: 'Está desculpad[o|a]. O esquilo, não. Aquele lá me deve um pão de mel.' }, { q: 'Eu precisava do livro.', a: 'Então viesse pedir, querid[o|a]! Eu dava o livro, um café e as notícias da rua.' }] } },
  tobias:  { name: 'Tobias', role: 'Neto da tecelã', size: 0.8, calm: 'sombria',
    angry: { text: 'Um esquilo puxou “{livro}” da minha mão! Eu puxei de volta e ele me mordeu! Isso não se faz, eu ainda não tinha acabado!',
      talk: [{ q: 'Ele machucou você?', a: 'Só um pouquinho. Mas eu chorei por causa do livro, não por causa do dedo.' }, { q: 'Era para o seu bem.', a: 'Todo mundo diz isso quando tira uma coisa de mim.' }] } },
  ismenia: { name: 'Ismênia', role: 'Bruxa da colina', calm: 'sombria',
    angry: { text: 'Acordei com um esquilo saindo pela janela, levando “{livro}”. Se queria o livro de volta, bibliotecári[o|a], bastava ter a coragem de vir buscar.',
      talk: [{ q: 'Fiquei com medo do que faria.', a: 'Medo. Ao menos é uma resposta honesta. Poucos me dão uma.' }, { q: 'O livro é da biblioteca.', a: 'E a escolha de me emprestar foi sua. Não se esqueça de qual das duas veio primeiro.' }] } },
  borin:   { name: 'Borin Barbacinza', role: 'Chefe da expedição', size: 0.84, calm: 'feliz',
    angry: { text: 'Um esquilo desceu quarenta metros de mina para me tomar “{livro}”. Quarenta metros! Eu dei a minha palavra de que devolvia no prazo.',
      talk: [{ q: 'Eu confio na sua palavra.', a: 'Não parece. Mas o bicho tem coragem. Ofereci um emprego a ele.' }, { q: 'Foi por segurança.', a: 'Segurança é avisar. Tomar é outra coisa, e a minha família conhece bem a diferença.' }] } },
  liria:   { name: 'Líria', role: 'Curandeira', size: 0.94, calm: 'sombria',
    angry: { text: 'O esquilo levou “{livro}” enquanto eu lavava as mãos, {nome}. Eu tinha gente esperando por mim. Gente doente. Você pensou nisso?',
      talk: [{ q: 'Pensei. Sinto muito.', a: 'Então pense mais alto da próxima vez, para eu poder ouvir.' }, { q: 'O livro era perigoso.', a: 'Tudo o que eu uso é perigoso. É por isso que eu leio antes.' }] } },
  alaric:  { name: 'Alaric Monteclaro', role: 'Prefeito', calm: 'feliz',
    angry: { text: 'Um roedor. No meu gabinete. Arrancou “{livro}” das minhas mãos diante de dois conselheiros! Isto é um ultraje, bibliotecári[o|a]!',
      talk: [{ q: 'Mil desculpas, senhor prefeito.', a: 'Mil é um bom começo. O conselho contará o resto.' }, { q: 'O livro não era seu.', a: 'Nesta vila, isso costuma ser uma questão de tempo.' }] } },
};

// Visitas. A pessoa conta o que precisa e quem joga escolhe o livro.
//   need     resumo do pedido, mostrado nas estantes
//   talk     duas rodadas de conversa; em cada uma só dá para fazer uma das duas perguntas
//   books    livros que mudam a história. Qualquer outro cai em `other`
//   after    conversa depois do empréstimo (também uma ou outra)
//   no       resposta a "não temos nenhum livro assim"; refuse é a notícia que isso provoca
//   when     só acontece se a visita citada terminou assim: id do livro, 'refuse', 'averted' ou 'yes'; '!' nega
//   late     a pessoa não devolve por conta própria
//   back     o que ela diz ao devolver; sem ele, vale o back do próprio livro
// Sem `books`, a visita é só conversa e usa yesLabel/noLabel.
// Nos textos: {nome} é o nome de quem joga, [o|a] varia com ele/ela, {livro} é o livro emprestado.
const VISITS = {
  petunia1: { day: 1, who: 'petunia', days: 2, need: 'Alegrar um pão que anda triste',
    text: 'Você é quem assumiu a biblioteca! {nome}, não é? Seja bem-vind[o|a] a Valmusgo, querid[o|a]. Estou com um problema: meu pão anda triste.',
    talk: [
      [{ q: 'Triste como?', a: 'Ele suspira quando eu corto. E não cresce! A massa fica lá, murcha, olhando para o teto.' },
       { q: 'Já tentou outra receita?', a: 'Tentei sete! A receita é boa, o que falta é vida na massa. Ela precisa se transformar, entende?' }],
      [{ q: 'O que mudou na padaria?', a: 'O inverno, querid[o|a]. A cozinha ficou fria, e o fermento antigo morreu de desgosto.' },
       { q: 'O que devo saber sobre a vila?', a: 'Que todo mundo aqui é boa gente. E que ninguém fala da menina Isaura perto da Ismênia. Nem perto do moleiro.' }],
    ],
    books: {
      fermentos: { back: 'Meu pão canta, {nome}! Afinadíssimo. O único problema é que agora os fregueses pedem bis.', yes: 'Cheira a pão! É este, eu sinto na ponta do nariz!', day: 2, rep: 4, title: 'Pão de Dona Petúnia canta ao sair do forno', text: 'A fornada de ontem entoou três canções populares. “É o fermento novo”, explica a padeira, que agradece à biblioteca. A fila deu a volta na praça.' },
      sol: { back: 'A massa dormiu em cima das pedras quentes e acordou feliz. Eu também dormi, para falar a verdade.', yes: 'Pedras que guardam calor? Para a massa descansar em cima! Que cabeça boa a sua.', day: 2, rep: 3, title: 'Padaria aquece a massa com pedras de sol', text: 'O pão de Dona Petúnia voltou a crescer. Ainda suspira, mas agora de satisfação.' },
    },
    other: { back: 'Li “{livro}” para o pão a noite toda. Ele não cresceu, mas ouviu sem interromper. Já é mais do que o meu marido fazia.', yes: '“{livro}”? Bem… se você diz que ajuda, eu leio para a massa.', day: 2, rep: -2, title: 'Padeira lê em voz alta para o pão', text: 'Dona Petúnia passou a noite lendo “{livro}” para a massa. O pão não cresceu, mas pareceu interessado.' },
    after: [{ q: 'Me traga um pão depois.', a: 'Dois! E um de mel para o gato.' }, { q: 'Cuidado com as páginas.', a: 'Vou ler de avental. Quer dizer, de avental limpo.' }],
    no: 'Ah. Tudo bem. O antigo bibliotecário também era… cuidadoso.',
    refuse: { day: 2, rep: -2, title: 'Pão segue suspirando', text: 'Clientes relatam melancolia no café da manhã. A padeira diz que pediu ajuda à biblioteca e saiu de mãos vazias.' } },

  tobias1: { day: 1, who: 'tobias', days: 3, need: 'Aquecer a casa da avó sem lenha',
    text: 'Oi! Você tem algum livro que ajude a esquentar uma casa? É para a minha avó. A lenha acabou e ela finge que não está com frio.',
    talk: [
      [{ q: 'Sua avó sabe que você veio?', a: 'Não… Eu queria fazer uma surpresa. Ela sempre diz que não precisa de nada.' },
       { q: 'Que tipo de calor você quer?', a: 'Fogo! Quer dizer, qualquer calor. Mas fogo é mais rápido, não é? Ouvi dizer que dá para fazer na mão.' }],
      [{ q: 'Você já mexeu com magia?', a: 'Uma vez. A cortina nem era tão boa assim.', mood: 'sombria' },
       { q: 'Como é a casa de vocês?', a: 'Pequena. Tem o tear, a cama e a lã. Muita lã. Até o teto.' }],
    ],
    books: {
      chamas: { back: 'A minha avó está bem. As lãs, não. Eu apaguei com a manta dela… Desculpa. Está cheirando a fumaça.', yes: 'Uau, um dragão na capa! Ela nunca mais vai sentir frio!', day: 3, rep: -8, blame: 1, title: 'Incêndio destrói o celeiro da tecelã', text: 'As chamas começaram na palma da mão de um menino, que tentava aquecer a avó. Os dois estão vivos. As lãs do inverno, não. No chão, um livro com o selo da biblioteca.',
        averted: 'O esquilo tirou o livro das mãos de Tobias quando a cortina começava a soltar fumaça. A avó agradece. Tobias, nem tanto.' },
      sol: { back: 'A vovó dorme abraçada com uma pedra! Ela deu até nome. Chama Heliodoro, igual ao moço do livro.', yes: 'Pedras que guardam o sol? Não é fogo, mas… ela pode segurar uma no colo!', day: 3, rep: 6, title: 'Tecelã dorme com o sol no colo', text: 'Tobias deixou pedras na janela o dia inteiro e, à noite, a casa ficou morna. A avó distribuiu cachecóis para a rua toda.' },
    },
    other: { back: 'A vovó leu “{livro}” comigo na padaria, perto do forno. Não esquentou a casa, mas foi a melhor noite do inverno.', yes: '“{livro}”? Será que tem figuras?', day: 3, rep: -2, title: 'Tecelã passa a noite na padaria', text: 'O neto levou para casa “{livro}”, que não esquentou ninguém. A avó dormiu ao lado do forno de Dona Petúnia.' },
    after: [{ q: 'Leia com a sua avó.', a: 'Com ela? Aí não é surpresa… Tá bom. Talvez.' }, { q: 'Volte se tiver dúvidas.', a: 'Volto! Eu sempre tenho dúvidas. Depois.' }],
    no: 'Nenhum? Tá bom. Vou procurar gravetos, então.',
    refuse: { day: 3, rep: -2, title: 'Menino procura gravetos na neve', text: 'Tobias foi visto de madrugada catando lenha molhada. A avó o buscou pela orelha e dormiram os dois na padaria.' } },

  ismenia1: { day: 1, who: 'ismenia', days: 3, late: true, need: 'Lidar com a ausência da irmã',
    text: 'Boa noite, bibliotecári[o|a]. Faz um ano que perdi minha irmã, Isaura. Procuro um livro que me ajude com o silêncio que ela deixou.',
    talk: [
      [{ q: 'Como ela partiu?', a: 'O rio a levou, perto do moinho. Foi o que disseram. Só havia uma testemunha, e ela gagueja quando me vê.' },
       { q: 'Você quer se despedir dela?', a: 'Despedir? Não. Quero ouvir a voz dela. Uma pergunta, uma resposta. Só isso.' }],
      [{ q: 'O que você perguntaria?', a: 'De quem foi a mão que não a segurou. Eu já sei o nome. Quero que ela confirme.', mood: 'sombria' },
       { q: 'Você tem conseguido dormir?', a: 'Não. Eu caminho até a ponte e volto. Se houvesse um chá para isso, eu tomaria o bule inteiro.' }],
    ],
    books: {
      sussurros: { mood: 'sombria', yes: 'Este. Você tem um coração bom. Espero que ele aguente.', anon: true, day: 3, rep: -8, blame: 2, title: 'Moleiro Anselmo é encontrado morto', text: 'Não havia ferimentos. Os vizinhos ouviram alguém recitar poemas na margem do rio, e depois uma segunda voz, de menina, que respondia. O livro citado pelas testemunhas pertence à biblioteca.',
        averted: 'O esquilo voltou com o livro e um bilhete: “Você sabia. Mesmo assim, me emprestou.” Na mesma noite, o moleiro Anselmo reforçou as trancas.' },
      luto: { back: 'Tomei a primeira xícara e dormi. A segunda me fez chorar até de manhã. A terceira ainda está no armário. Não estou pronta para ela.', late: false, mood: 'sombria', yes: 'Chás para o luto. Não foi o que pedi. Talvez seja o que eu precisava pedir.', day: 3, rep: 6, title: 'Vela acesa na margem do rio', text: 'Ismênia passou a noite junto à água com um bule e duas xícaras. De manhã, uma delas estava vazia. Ela dormiu até o meio-dia, pela primeira vez em um ano.' },
    },
    other: { back: 'Li “{livro}” na ponte, em voz alta, como lia para Isaura. Não era o que eu procurava. Obrigada mesmo assim.', late: false, yes: '“{livro}”. Você não me ouviu, ou ouviu bem demais.', day: 3, rep: -1, title: 'Bruxa é vista lendo na ponte', text: 'Ismênia leu “{livro}” inteiro sob a chuva, sem virar o rosto. O moleiro Anselmo reforçou as trancas e não quis comentar.' },
    after: [{ q: 'Sinto muito por Isaura.', a: 'Obrigada. Quase ninguém diz o nome dela em voz alta.' }, { q: 'O que você vai fazer?', a: 'Ler. Depois, o que tiver de ser feito.', mood: 'sombria' }],
    no: 'Nenhum. Entendo. Há outros caminhos. Sempre há.',
    refuse: { day: 3, rep: 0, title: 'Passos na ponte do moinho', text: 'Alguém caminhou de um lado para o outro a noite toda. O moleiro Anselmo reforçou as trancas e não quis comentar.' } },

  borin1: { day: 2, who: 'borin', days: 4, need: 'Passar por uma galeria fechada na mina',
    text: 'Você deve ser {nome}. Sou eu que trago os livros. Hoje sou eu que preciso de um: tem uma galeria fechada lá embaixo, e a rocha não cede na picareta.',
    talk: [
      [{ q: 'O que há atrás da parede?', a: 'Não sei. Mas ultimamente ela tem cantado. Baixinho. Os rapazes querem cantar de volta.', mood: 'sombria' },
       { q: 'Precisa ser por ali?', a: 'Preciso chegar do outro lado. Por onde, tanto faz. Meu avô falava de uns caminhos antigos, mas ninguém tem o mapa.' }],
      [{ q: 'Quem desce com você?', a: 'Dagna e Orri. Ela tem juízo. Ele tem vinte anos.' },
       { q: 'O teto é firme?', a: 'Firme feito promessa de prefeito. Escoramos o que deu.', mood: 'sombria' }],
    ],
    books: {
      pedras: { back: 'Tome as suas canções. O Orri não vai voltar a andar. Ele cantava bem, sabe? Era o que cantava melhor.', yes: 'Canções! Os rapazes vão gostar. O eco lá embaixo é bonito.', day: 5, rep: -8, blame: 1, title: 'Desabamento na mina soterra dois anões', text: 'Cantaram o terceiro verso e o teto respondeu. Dagna e Orri foram retirados com vida após nove horas. Orri não voltará a andar. Borin não falou com a imprensa, só perguntou pela biblioteca.',
        averted: 'O esquilo desceu à mina e voltou com as partituras. Horas depois, a galeria desabou sozinha. Não havia ninguém embaixo.' },
      estradas: { back: 'Andei pelo túnel do meu avô com a mão na parede o caminho todo. Tinha as iniciais dele no fim. Ele nunca mentiu para nós.', yes: 'Ora, veja! O túnel do meu avô, com escada e tudo. O velho não era mentiroso!', day: 5, rep: 6, title: 'Anões reencontram túnel de cem anos', text: 'Com um mapa da biblioteca, a equipe contornou a galeria fechada e achou um lago subterrâneo. À noite, dizem, a parede ainda canta. Ninguém respondeu.' },
    },
    other: { back: '“{livro}” segurou uma viga por três dias. Amassou um canto. Se perguntarem, foi um livro muito corajoso.', yes: '“{livro}”. Hum. Se não servir para ler, serve de calço.', day: 5, rep: -2, title: 'Livro é usado como escora', text: '“{livro}” foi visto segurando uma viga na mina. Borin garante que é o uso mais sincero que já deu a um livro.' },
    after: [{ q: 'Não se arrisque à toa.', a: 'À toa, nunca. Por minério, às vezes.' }, { q: 'O que mais trazem amanhã?', a: 'O que a terra der. Ela anda generosa. Isso me preocupa.' }],
    no: 'Nada? Hum. Picareta, então. Os rapazes não vão gostar.',
    refuse: { day: 5, rep: -2, title: 'Mina parada por falta de caminho', text: 'Onze picaretas quebradas e a rocha intacta. Sem trabalho, os anões jogaram dados no escuro. A parede cantou o tempo todo.' } },

  liria1: { day: 2, who: 'liria', days: 3, need: 'Salvar uma menina com febre cinzenta',
    text: 'Desculpe a pressa. A filha do ferreiro, Nina, está ardendo de febre cinzenta. Já tentei tudo o que sei. Preciso de algo que eu ainda não saiba.',
    talk: [
      [{ q: 'Quanto tempo ela tem?', a: 'Tem seis anos. E, com sorte, dois dias.', mood: 'sombria' },
       { q: 'O que você já tentou?', a: 'Chás, compressas, rezas. O calor volta sempre. Se eu ao menos conseguisse segurar a febre por uma noite…' }],
      [{ q: 'Até onde você iria?', a: 'Minha professora conhecia uma cura que nunca falha. Ela morreu velhinha, aos trinta e quatro anos.', mood: 'sombria' },
       { q: 'E se não der certo?', a: 'Então seguro a mão dela até o fim. Mas não me peça para começar por aí.' }],
    ],
    books: {
      sangue: { back: 'A Nina correu pela praça hoje. Eu vi, sentada. Ando me sentando bastante. Não faça essa cara: eu faria de novo.', yes: 'Eu conheço essa letra. Se perguntarem, diga que fui eu quem insistiu.', mood: 'sombria', day: 4, rep: 6, title: 'Nina acorda e pede panquecas', text: 'A filha do ferreiro está curada. A curandeira Líria, de trinta anos, assinou a alta com a letra trêmula de uma anciã. Ela sorria.',
        averted: 'O esquilo trouxe o livro antes do fim do ritual. A febre de Nina cedeu pela metade: ela viverá, mas não enxerga mais.' },
      gelo: { back: 'A febre baixou na segunda noite. Ela perdeu a voz, mas me desenhou com um chapéu enorme. Eu nem uso chapéu.', yes: 'Água que lembra do gelo… Isso pode segurar a febre. Pode mesmo!', day: 4, rep: 3, title: 'Nina vence a febre, mas perde a voz', text: 'Foram duas noites de compressas que nunca esquentavam. A menina está viva e desenha tudo o que quer dizer. O primeiro desenho foi um livro azul.' },
    },
    other: { back: 'Procurei até a última página de “{livro}”. Não havia nada. Ela segurou o meu dedo até o fim. Guarde isto, por favor.', yes: '“{livro}”… Está bem. Eu procuro alguma coisa aqui. Qualquer coisa.', mood: 'sombria', day: 4, rep: -9, title: 'A vila se despede de Nina', text: 'A filha do ferreiro não resistiu à febre cinzenta. Na cabeceira, a curandeira ainda procurava uma resposta em “{livro}”. Não havia nenhuma.' },
    after: [{ q: 'Cuide de você também.', a: 'Depois. Sempre dá para ser depois.' }, { q: 'Me avise como ela está.', a: 'Você vai saber. Se a forja acender, é porque deu certo.' }],
    no: 'Nenhum? Tem certeza? …Então vou segurar a mão dela. Isso eu ainda posso fazer.',
    refuse: { day: 4, rep: -8, title: 'A vila se despede de Nina', text: 'A filha do ferreiro não resistiu à febre cinzenta. A forja ficou apagada. “Havia um livro”, disse o pai. “Alguém disse que não.”' } },

  petunia2: { day: 3, who: 'petunia',
    text: 'Não vim buscar livro nenhum, vim conversar! Está sabendo, {nome}? A Ismênia comprou sete frascos vazios na feira. Sete! E perguntou a que horas o moleiro janta.',
    altText: { when: { ismenia1: 'sussurros' }, mood: 'sombria', text: 'Coitado do Anselmo… E sabe o que andam dizendo na padaria? Que o livro saiu daqui. Eu disse que não, claro. Eu disse que você jamais faria isso.' },
    talk: [
      [{ q: 'O que houve entre Anselmo e Isaura?', a: 'A menina caiu da ponte do moinho. Ele jurou que não viu nada. Mas estava com a roupa molhada até o peito.', mood: 'sombria' },
       { q: 'E o prefeito, como é?', a: 'Um homem muito limpo. Quem limpa tanto as mãos, eu sempre me pergunto o que andou pegando.' }],
      [{ q: 'Quem mais precisa de ajuda?', a: 'O Tobias. Anda roubando peixe defumado. Logo ele, que odeia peixe!' },
       { q: 'Por que me conta tudo isso?', a: 'Porque o outro bibliotecário não quis ouvir. E foi embora de noite, sem o chapéu.', mood: 'sombria' }],
    ],
    yesLabel: 'Obrigad[o|a] por contar', yes: 'Você não ouviu nada de mim, hein?' },

  alaric1: { day: 3, who: 'alaric', days: 2, late: true, need: 'Um volume sobre a origem das famílias da vila',
    text: 'Bibliotecári[o|a]. Soube que chegou um volume sobre a origem das famílias da vila. A prefeitura gostaria de… guardá-lo em segurança. Pura formalidade.',
    talk: [
      [{ q: 'Quando pretende devolver?', a: 'Quando terminar. Sou um leitor lento, sabe? Muito lento.' },
       { q: 'Por que esse interesse?', a: 'Orgulho. Os Monteclaro fundaram Valmusgo. É bom que todos os livros concordem.' }],
      [{ q: 'O senhor conhece o conteúdo?', a: 'Boatos antigos sobre anões e marcos de terra. Seria uma pena que gente simples os levasse a sério.' },
       { q: 'O que houve com o antigo bibliotecário?', a: 'Pediu para sair. Eu ajudei a carregar as malas. Ele nem precisou pedir.' }],
    ],
    books: {
      linhagem: { yes: 'Excelente. O orçamento da biblioteca terá a minha simpatia.', day: 5, rep: 6, destroys: true, title: 'Prefeitura anuncia verba para a biblioteca', text: 'O prefeito elogiou “a colaboração d[o novo bibliotecário|a nova bibliotecária]”. No mesmo dia, a chaminé da prefeitura cobriu a praça de cinzas de papel. Num dos pedaços ainda se lia a palavra “anões”.',
        averted: 'O esquilo entrou pela chaminé da prefeitura e voltou com o livro chamuscado, porém inteiro. O prefeito nega ter acendido a lareira.' },
      pato: { late: false, back: 'Li em praça pública a história da minha família. Era um pato, {nome}. Um pato. O povo aplaudiu de pé, e isso foi o pior.', yes: 'Um rei? Uma coroa? Perfeito. Deve ser este.', day: 5, rep: 4, title: 'Prefeito cita pato em discurso oficial', text: 'Alaric Monteclaro leu em praça pública o que julgava ser a história da sua família. Era a do pato. Ninguém teve coragem de interromper.' },
    },
    other: { late: false, back: 'Devolvo “{livro}”. Li com atenção e sublinhei as partes que me pareceram uma ofensa. São muitas.', yes: '“{livro}”? Não me lembro de ter pedido isto. Mas lerei. Com atenção.', mood: 'sombria', day: 5, rep: -4, title: 'Prefeito diz ter recebido o livro errado', text: 'Alaric Monteclaro agitou um exemplar de “{livro}” durante quarenta minutos e chamou a biblioteca de “confusa ou esperta demais”.' },
    after: [{ q: 'O prazo é de dois dias.', a: 'Que graça. Prazos.' }, { q: 'Às ordens, senhor prefeito.', a: 'É assim que se faz carreira, {nome}.' }],
    no: 'Nenhum? Curioso. O seu antecessor também gostava dessa palavra.',
    refuse: { day: 5, rep: -6, title: 'Prefeito questiona a gestão da biblioteca', text: 'Em discurso de quarenta minutos, Alaric Monteclaro falou em “arrogância” e “poeira”. O orçamento das velas foi cortado pela metade.' } },

  ismenia2a: { day: 4, who: 'ismenia', when: { ismenia1: '!sussurros' }, days: 2, late: true, need: 'Algo que acalme. Que acalme bastante',
    text: 'Desta vez nada de vozes nem de mortos, {nome}. Preciso de uma receita. Algo que acalme. Que acalme bastante.',
    talk: [
      [{ q: 'É para você?', a: 'É para um jantar. Vou levar sopa a um vizinho que não dorme bem. Culpa costuma tirar o sono.', mood: 'sombria' },
       { q: 'Acalmar quanto?', a: 'O bastante para que alguém pare de repetir que não viu nada.', mood: 'sombria' }],
      [{ q: 'O que você quer de verdade?', a: 'Que ele diga. Em voz alta, uma vez. Se ele dissesse, eu nem precisaria da sopa.' },
       { q: 'Isaura ia querer isso?', a: '…Ela guardava aranhas em caixinhas para ninguém pisar. Não me faça essa pergunta.', mood: 'sombria' }],
    ],
    books: {
      raizes: { yes: 'Três gotas, sete gotas. Tenho boa memória.', mood: 'sombria', anon: true, day: 6, rep: -8, blame: 2, title: 'Moleiro Anselmo morre durante o jantar', text: 'Na mesa havia sopa, pão e um cálice com cheiro de raiz. O boticário reconheceu a receita: capítulo sete de um livro da biblioteca.',
        averted: 'O esquilo trouxe o livro com uma página marcada: a sétima. Na mesma noite, Anselmo confessou ao conselho que demorou a pular quando Isaura caiu no rio.' },
      espelho: { yes: 'Um espelho. Isso não acalma ninguém, {nome}. …Mas serve.', day: 6, rep: 3, title: 'Moleiro confessa diante de um espelho', text: 'Anselmo olhou o próprio reflexo e não conseguiu mais parar de falar: Isaura caiu, e ele demorou a pular. O conselho discute se vale uma verdade arrancada à força.' },
      luto: { back: 'Tomei a última xícara antes de falar ao conselho. Anselmo chorou, eu também. Ainda não o perdoei. Mas dormi.', late: false, yes: 'Chá. Para mim, você quer dizer. …Você é teimos[o|a].', day: 6, rep: 6, title: 'Ismênia fala diante do conselho', text: 'Descansada e sem veneno, a bruxa contou em praça pública o que viu na ponte. Anselmo confessou: Isaura caiu, e ele demorou a pular. Ninguém sabe ainda como perdoar isso.' },
    },
    other: { back: 'Deixei “{livro}” na porta dele, junto com a sopa. Ele leu. Veio me devolver pessoalmente e mal conseguiu falar.', late: false, yes: '“{livro}”. Isto não acalma ninguém. Imagino que você saiba.', day: 6, rep: 1, title: 'Sopa esfria à porta do moleiro', text: 'Ismênia deixou uma panela e um exemplar de “{livro}” na porta de Anselmo. A sopa era só sopa. Ele chorou assim mesmo.' },
    after: [{ q: 'Pense bem, Ismênia.', a: 'Há um ano não faço outra coisa.', mood: 'sombria' }, { q: 'Boa sorte no jantar.', a: 'Sorte. É uma palavra curiosa para isto.' }],
    no: 'Nenhum. Você mente com educação. Talvez enxergue mais do que eu queria.',
    refuse: { day: 6, rep: 3, title: 'Bruxa e moleiro discutem na ponte', text: 'Sem magia e sem veneno, Ismênia gritou até ficar rouca. Anselmo ouviu tudo. No fim, disse só: “Eu demorei a pular”. Ninguém sabe ainda como perdoar isso.' } },

  ismenia2b: { day: 4, who: 'ismenia', when: { ismenia1: 'sussurros' }, mood: 'sombria',
    text: 'Eu a ouvi, {nome}. Isaura. Ela me contou tudo sobre a ponte. Depois eu li o último poema. Achei que você deveria saber por mim, e não pelo jornal.',
    talk: [
      [{ q: 'Você se arrepende?', a: 'Ela me pediu que não fizesse aquilo. Foi a última coisa que me disse. Agora não responde mais.', mood: 'sombria' },
       { q: 'Por que me contar?', a: 'Porque o livro passou pela sua mão antes de passar pela minha.', mood: 'sombria' }],
      [{ q: 'Vai devolver o livro?', a: 'Se mandar buscar, eu entrego. Se não mandar, ele vai continuar me chamando.', mood: 'sombria' },
       { q: 'O que faço agora?', a: 'O mesmo que eu. Acorda, veste o casaco e finge que o rio faz menos barulho.', mood: 'sombria' }],
    ],
    yesLabel: 'Ficar em silêncio', yes: 'Foi o que imaginei. Nós dois[| duas] vamos ter que aprender a conviver com isso.' },

  borin2: { day: 4, who: 'borin', days: 3, need: 'Saber de quem era a terra antes da vila',
    text: 'Um dos rapazes folheou um livro antes de trazer para você. Tinha o nome da minha bisavó e um desenho de cerca. Quero saber de quem era esta terra.',
    talk: [
      [{ q: 'O que sua família contava?', a: 'Que a mina era nossa casa. Que um dia acordamos e havia uma cerca, e um homem simpático cobrando entrada.', mood: 'sombria' },
       { q: 'Por que só agora?', a: 'Porque só agora vi o nome dela escrito. Antes era só história de velho.' }],
      [{ q: 'E se for verdade?', a: 'Então a minha família passou cem anos pedindo licença para entrar na própria casa.', mood: 'sombria' },
       { q: 'O que você vai fazer?', a: 'Ler. Depois respirar. Depois, não sei. Prometo que nessa ordem.' }],
    ],
    books: {
      linhagem: { back: 'Li três vezes. Na terceira, li em voz alta, para a minha bisavó ouvir. Agora ele precisa ficar aqui, onde todos possam ler.', yes: 'É este. Olhe aqui: “Barbacinza”. Guardo com a minha vida.', day: 6, rep: 5, title: 'Anões reivindicam as minas de Valmusgo', text: 'Com o livro nas mãos, Borin leu as escrituras em voz alta diante da prefeitura. As picaretas pararam. Metade da vila aplaudiu, e a outra metade foi conferir as próprias cercas.',
        averted: 'O esquilo recolheu o livro antes que Borin chegasse ao fim. Os anões trabalharam sem cantar. Faltavam doze páginas.' },
      estradas: { back: 'Copiei o mapa inteiro na parede da mina. Sem cerca nenhuma. Os rapazes passam por ele e ficam mais altos.', yes: 'Mapas de cem anos… e nenhuma cerca neles. Já é alguma coisa.', day: 6, rep: 3, title: 'Mapa antigo não mostra cerca nenhuma', text: 'Borin pendurou um mapa da biblioteca na entrada da mina. Quem passa procura os marcos dos Monteclaro. Quem procura não acha.' },
    },
    other: { back: 'Os rapazes leram “{livro}” no refeitório. Ninguém riu. Eles esperavam outro livro, e eu também.', yes: '“{livro}”. Não era este. Mas vi na sua cara que você sabe qual era.', mood: 'sombria', day: 6, rep: -3, title: 'Silêncio na mina', text: 'Os anões trabalharam sem cantar. Borin devolveu “{livro}” à mesa do refeitório e perguntou o que faz um livro ser escondido.' },
    after: [{ q: 'Leia com calma.', a: 'Calma eu tenho. Cem anos dela.' }, { q: 'O prefeito não vai gostar.', a: 'Então estamos começando bem.' }],
    no: 'Não tem. Hum. Então tem alguma coisa ali. Obrigado por responder, mesmo sem querer.',
    refuse: { day: 6, rep: -3, title: 'Silêncio na mina', text: 'Os anões trabalharam sem cantar. Borin perguntou a um velho tabelião o que faz um livro ser escondido. Não teve resposta.' } },

  tobias2: { day: 5, who: 'tobias', days: 2, need: 'Cuidar de um “gato” verde com asas',
    text: 'Preciso muito, muito de ajuda. Eu achei um… gato. Ele está no porão. Como é que se cuida de um gato que solta fumaça?',
    talk: [
      [{ q: 'Que gato solta fumaça?', a: 'Um gato verde. Com asas. Pequenas! Ele é muito pequeno.' },
       { q: 'Ele está com fome?', a: 'Sempre! Só come peixe defumado. Eu gastei tudo o que tinha. E um pouco do que não tinha.' }],
      [{ q: 'Por que não chamar os guardas?', a: 'Porque eles têm lanças, e ele tem medo de trovão.', mood: 'sombria' },
       { q: 'Ele confia em você?', a: 'Quase. Ontem deixou eu chegar perto. Mas eu olhei nos olhos dele e ele chorou faísca.' }],
    ],
    books: {
      dragao: { back: 'Ele me deixou fazer carinho, {nome}! Curvei no primeiro dia, dei peixe no segundo e olhei no terceiro. A vovó diz que ele é da família.', yes: 'Como você sabia que… É um gato! Mas obrigado. Obrigado mesmo!', day: 7, rep: 10, title: 'Filhote de dragão aquece a praça', text: 'Seguindo um livro da biblioteca, Tobias apresentou à vila o seu “gato”. O animal agora dorme sob o chafariz congelado, que descongelou. A avó do menino tricotou um cachecol de seis metros.',
        averted: 'Sem o livro, Tobias não soube o que fazer no terceiro encontro. O filhote fugiu para a floresta, mas dizem que volta de noite para jantar.' },
      chapeu: { back: 'O Fumaça adorou o chapéu! Comeu a aba, mas adorou. Ele agora só dorme lá dentro.', yes: 'Um chapéu! Ele cabe num chapéu, eu acho. Por enquanto.', day: 7, rep: 4, title: 'Chapéu do mercado solta fumaça', text: 'Um menino passeia pela vila com um chapéu enorme que espirra faíscas. Os guardas preferiram não perguntar. Dizem que o chapéu ronrona.' },
    },
    other: { back: 'Eu li “{livro}” para ele dormir. Aí os guardas chegaram. Ele foi embora no meio da história e não sabe como termina.', yes: '“{livro}”… Tá. Eu leio para ele dormir.', day: 7, rep: -3, title: 'Guardas afugentam dragão filhote', text: 'O animal foi encontrado num porão, enrolado em cobertores, ao lado de um exemplar de “{livro}”. Voou para o norte, sozinho, durante a tempestade.' },
    after: [{ q: 'Dê um nome ao gato.', a: 'Já dei. É Fumaça. Ele espirrou quando ouviu, então gostou.' }, { q: 'Conte para a sua avó.', a: 'Ela já sabe. Achei um casaquinho verde com dois furos nas costas.' }],
    no: 'Nada? Nadinha? Então vou ter que inventar sozinho.',
    refuse: { day: 7, rep: -4, title: 'Guardas afugentam dragão filhote', text: 'O animal foi encontrado num porão, embrulhado em cobertores. Voou para o norte, sozinho, durante a tempestade. Um menino correu atrás até a estrada.' } },

  petunia3: { day: 5, who: 'petunia', mood: 'sombria', days: 2, need: 'Companhia que traga novidades',
    text: '{nome}, querid[o|a], ando me sentindo sozinha na padaria. Queria um livro que me fizesse companhia. Alguém que me contasse as novidades…',
    talk: [
      [{ q: 'Que tipo de novidades?', a: 'Ah, coisa pouca. Quem casa, quem briga, quem deve. O que se diz quando a porta fecha.', mood: 'sombria' },
       { q: 'As pessoas não conversam com você?', a: 'Conversam sobre pão. Quando chego perto, mudam de assunto. Você sabe como é isso?', mood: 'sombria' }],
      [{ q: 'E se ouvir algo que machuque?', a: 'Pelo menos eu saberia. É pior imaginar, não é?' },
       { q: 'Já pensou em ter um bicho?', a: 'Um bicho que fala? Seria uma maravilha! Eu teria até o que fazer com as migalhas.' }],
    ],
    books: {
      paredes: { back: 'Leve isto daqui, por favor. As paredes falaram de todos. E, quando não sobrou ninguém, falaram de mim. Eu também disse coisas feias, {nome}.', yes: 'Paredes que conversam! Vai ser a melhor reforma da vila!', day: 7, rep: -8, blame: 1, title: 'Paredes da vila começam a falar', text: 'Três noivados desfeitos, uma sociedade rompida e um padre em lágrimas. As paredes repetiram tudo o que já foi dito em segredo. Dona Petúnia fechou a padaria e pede desculpas a todos, um por um.',
        averted: 'O esquilo voltou com o livro e farinha até as orelhas. Só uma parede chegou a falar, e apenas sobre o tempo.' },
      corvos: { back: 'Tenho três amigos novos! Um deles sabe dizer “bom dia” e um palavrão. Estou trabalhando no palavrão.', yes: 'Corvos! Eles gostam de casca de pão? Claro que gostam!', day: 7, rep: 5, title: 'Corvos fazem fila na padaria', text: 'Em troca de migalhas, as aves contam a Dona Petúnia as novidades da floresta. São quase todas sobre minhocas. Ela nunca esteve tão bem informada.' },
    },
    other: { back: 'Briguei com “{livro}” a semana toda e fizemos as pazes ontem. Foi boa companhia. Não responde, mas também não fofoca.', yes: '“{livro}”. Bom, é um livro. Livro também é companhia.', day: 7, rep: -1, title: 'Padeira conversa com livro no balcão', text: 'Dona Petúnia discute em voz alta com “{livro}” entre uma fornada e outra. Garante que ele perde quase todas.' },
    after: [{ q: 'Apareça para conversar.', a: 'Com você? Sobre o que não é pão? Ah, querid[o|a]… apareço sim.' }, { q: 'Cuidado com o que ouvir.', a: 'Eu só escuto. Quem repete é a minha boca, e nela eu não mando.' }],
    no: 'Nenhunzinho? Pois saiba que eu descubro as coisas do mesmo jeito.',
    refuse: { day: 7, rep: -1, title: 'Padaria ganha parede nova', text: 'É uma parede comum. Dona Petúnia conversa com ela mesmo assim e garante que é ótima ouvinte.' } },

  alaric2: { day: 6, who: 'alaric',
    text: 'Serei breve, {nome}. Quero o registro de empréstimos: quem leu o quê, e quando. Há pessoas nesta vila lendo coisas… inconvenientes.',
    talk: [
      [{ q: 'O que fará com os nomes?', a: 'Conversar. Eu converso muito bem, sobretudo com guardas ao lado.' },
       { q: 'Inconvenientes para quem?', a: 'Para a ordem. Que, por coincidência, mora na minha casa.' }],
      [{ q: 'E se eu recusar?', a: 'Então o seu nome será o primeiro da minha lista.' },
       { q: 'O conselho sabe disso?', a: 'O conselho se reúne amanhã. Até lá, quem sabe de tudo sou eu.' }],
    ],
    yesLabel: 'Entregar o registro', noLabel: 'Negar o registro',
    yes: 'Sensat[o|a]. A história é escrita por pessoas sensatas.', no: 'Que nobre. Veremos quanto pesa a nobreza no inverno.',
    agree: { day: 7, rep: -6, blame: 1, title: 'Guardas batem de porta em porta', text: 'Com uma lista nas mãos, os guardas revistaram as casas de quem frequentava a biblioteca. Levaram livros, cartas e dois anões. Muitos leitores juraram nunca mais pedir um livro.' },
    refuse: { day: 7, rep: 6, title: 'Biblioteca nega nomes ao prefeito', text: 'A notícia correu depressa. De manhã, havia pão, uma pedra polida e um cachecol na porta da biblioteca. Nenhum bilhete. Não precisava.' } },

  liria2: { day: 6, who: 'liria', days: 1, need: 'Um remédio para quatro casas com febre',
    text: 'A febre cinzenta voltou, {nome}. Quatro casas. Desta vez há tempo, se eu tiver um remédio que possa preparar em quantidade.',
    talk: [
      [{ q: 'Que tipo de remédio?', a: 'Uma tintura. Forte, de raiz. Já vi funcionar, mas não me lembro da dose. E a dose é tudo.' },
       { q: 'Você está bem?', a: 'Estou cansada. Mas cansaço passa.', mood: 'sombria' }],
      [{ q: 'E se errarem a dose?', a: 'Vira veneno. Todo livro de cura ensina isso. Por isso eu conto as gotas em voz alta.' },
       { q: 'Quem vai ajudar você?', a: 'O ferreiro. E a vila inteira, se eu pedir direito.' }],
    ],
    books: {
      raizes: { back: 'Três gotas em cada xícara. Quatro casas dormiram sem febre. Eu contei tantas vezes que agora conto até os meus passos.', yes: 'É este! Três gotas, nem uma a mais. Quatro casas vão dormir hoje.', day: 7, rep: 8, title: 'Febre cinzenta é contida', text: 'As quatro famílias passam bem. Líria contou cada gota em voz alta, e as crianças da vila já transformaram a contagem em cantiga.',
        averted: 'O esquilo pegou o livro antes da última dose. Três casas estão curadas. Na quarta, ainda esperam.' },
      gelo: { back: 'A vila inteira trocou compressas a noite toda. Até o prefeito molhou um pano. Não curou, mas ninguém ficou sozinho.', yes: 'As compressas… Não cura, mas segura. Eu me viro com isso.', day: 7, rep: 4, title: 'Vila faz mutirão contra a febre', text: 'Sem remédio, mas com água que não esquenta, os vizinhos se revezaram a noite toda. Ninguém morreu. Ninguém dormiu.' },
    },
    other: { back: '“{livro}” não tinha o que eu precisava. São onze casas agora. Preciso ir. Desculpe a pressa.', yes: '“{livro}”? Eu… vou procurar. Deve haver alguma coisa.', mood: 'sombria', day: 7, rep: -6, title: 'Febre cinzenta se espalha', text: 'São agora onze casas. A curandeira folheou “{livro}” até a vela acabar.' },
    after: [{ q: 'Conte as gotas em voz alta.', a: 'Sempre. Um, dois, três, e para.' }, { q: 'Descanse amanhã.', a: 'Amanhã. Gosto de como essa palavra soa.' }],
    no: 'Nenhum. Vou ferver água e contar as horas, então.',
    refuse: { day: 7, rep: -6, title: 'Febre cinzenta se espalha', text: 'São agora onze casas. A curandeira trabalha sem dormir e sem o livro de que precisava.' } },

  ismenia3: { day: 7, who: 'ismenia', days: 1, late: true, need: 'Fazer a vila esquecer esta semana',
    text: 'Os anões me falaram de um livro que ninguém lembra de ter visto. Se eu o ler hoje, na praça, amanhã ninguém saberá o que houve nesta semana: nem as perdas, nem as culpas. Nem você, {nome}.',
    talk: [
      [{ q: 'E as coisas boas?', a: 'Vão junto. O esquecimento não sabe escolher.', mood: 'sombria' },
       { q: 'O que você quer esquecer?', a: 'Uma ponte. E o rosto que faço quando penso nela.', mood: 'sombria' }],
      [{ q: 'Quem lembraria de Isaura?', a: '…Ninguém. Eu tentei não pensar nessa parte.', mood: 'sombria' },
       { q: 'Isso me salvaria do conselho?', a: 'Não haveria conselho. Você acordaria sem uma mancha. E sem saber por que verifica as mãos.' }],
    ],
    books: {
      naoesta: { mood: 'sombria', yes: 'Foi um prazer conhecê-l[o|a], {nome}. Será de novo.' },
      luto: { late: false, yes: 'A última xícara é para perdoar. Está bem. Vamos lembrar.' },
    },
    other: { late: false, yes: '“{livro}”. Não é o que pedi. Então é um não. Um não gentil.' },
    after: [{ q: 'Adeus, Ismênia.', a: 'Até logo. Prefiro até logo.' }, { q: 'Você vai ficar bem?', a: 'Algum dia. É mais do que eu tinha na semana passada.' }],
    no: 'Não tem. Você olhou para ele quando disse isso. Então vamos lembrar. Dói mais, mas é nosso.' },
};

// Livro proibido entregue a quem não sabia o que estava levando.
const MISUSE = { rep: -6, blame: 1, title: 'Livro proibido circula pela vila', text: '{quem} levou “{livro}” para casa sem saber do que se tratava. Desde então, os relógios da rua andam para trás e ninguém quer apagar a luz. O selo na capa é o da biblioteca.' };

// Notícias fixas de cada dia. Funcionam como pistas.
const NEWS = [
  { day: 1, title: 'Biblioteca reabre sob nova direção', text: '{nome} assume hoje o balcão. O bibliotecário anterior deixou a vila “por motivos pessoais”, segundo a prefeitura. Os anões prometem livros novos todos os dias. O conselho espera bom senso.' },
  { day: 1, title: 'Um ano sem Isaura', text: 'A irmã mais nova de Ismênia se afogou perto do moinho. O moleiro Anselmo, única testemunha, continua afirmando que nada viu.' },
  { day: 1, title: 'Inverno chega mais cedo', text: 'Falta lenha seca em toda a vila. A tecelã avisa que vende cachecóis, mas não aceita pena.' },
  { day: 2, when: { ismenia1: 'sussurros' }, title: 'Luzes estranhas na colina', text: 'Moradores viram velas negras na casa de Ismênia. Alguém ensaiava versos e repetia um nome. Não era o de Isaura: era o de Anselmo.' },
  { day: 2, when: { tobias1: 'chamas' }, title: 'Cheiro de queimado na rua da lã', text: 'Vizinhos da tecelã encontraram marcas de mãos chamuscadas na cerca. Eram mãos jovens.' },
  { day: 2, title: 'Febre cinzenta preocupa famílias', text: 'A curandeira Líria pede que se ferva a água. O ferreiro fechou a forja para cuidar da filha.' },
  { day: 3, when: { borin1: 'pedras' }, title: 'Pratos tremem no armário', text: 'O coro dos anões ensaia todas as noites. Ontem, a rua inteira vibrou no segundo verso.' },
  { day: 3, title: 'Prefeito encomenda novo retrato', text: 'Será o quarto deste ano. A placa dirá “Monteclaro, fundadores de Valmusgo desde sempre”.' },
  { day: 4, title: 'Dica da semana: raízes', text: 'O boticário lembra que remédio e veneno são a mesma palavra em élfico antigo. “Contem as gotas”, pede.' },
  { day: 5, when: { ismenia2a: 'raizes' }, title: 'Moleiro recebe sopa de presente', text: 'Anselmo contou, surpreso, que alguém deixou uma panela à sua porta com um convite para o jantar.' },
  { day: 5, title: 'Some peixe defumado do mercado', text: 'É o terceiro furto da semana. As pegadas no telhado são pequenas e têm garras.' },
  { day: 6, when: { petunia3: 'paredes' }, title: 'Parede da padaria tosse', text: 'Clientes juram que ela pigarreou, como quem se prepara para um longo discurso.' },
  { day: 6, title: 'Conselho marca reunião para amanhã', text: 'Na pauta: a biblioteca. O encontro será aberto ao público, e a vila inteira promete comparecer.' },
  { day: 7, title: 'Hoje o conselho decide', text: 'Ao fim do expediente, Valmusgo dirá o que pensa de quem escolhe o que a vila pode ler.' },
];

// job diz se quem joga continua ou não no cargo.
const ENDINGS = {
  expulso: { title: 'A estrada para fora de Valmusgo', text: 'O conselho não levantou a voz. Leu, um por um, os títulos que passaram pelas mãos de {nome} e o que veio depois de cada um. Ninguém precisou votar.',
    job: 'Você não trabalha mais na biblioteca. Deram-lhe uma mala, uma vela e até o amanhecer. Ao sair, você ouviu alguém varrendo os degraus para a próxima pessoa.' },
  esquecido: { title: 'Biblioteca reabre sob nova direção', text: 'Você acordou no balcão com a marca da madeira no rosto. Um jornal esperava por você, os anões prometiam livros novos e uma mulher de chapéu pontudo acenava do outro lado da rua, com os olhos cheios de lágrimas que não sabia explicar. Na margem de um livro, com a sua letra, havia uma frase: “Conte as gotas”. Você não lembrava de ter escrito aquilo.',
    job: 'Você continua trabalhando na biblioteca. É o seu primeiro dia. Ao que parece.' },
  guardiao: { title: '[O guardião|A guardiã] de Valmusgo', text: 'O conselho se levantou quando {nome} entrou. Não por ter acertado sempre, mas porque todos viram o quanto pesava cada livro entregue.',
    job: 'Você continua na biblioteca, e agora para sempre, se quiser. Deram-lhe a chave da porta da frente. É mais pesada do que parece.' },
  porta: { title: 'A porta fechada', text: 'O conselho falou pouco. Os livros estavam a salvo e em ordem, disseram. Ninguém soube dizer o mesmo das pessoas.',
    job: 'Você continua na biblioteca, já que ninguém mais quis o cargo. Os dias são silenciosos. Às vezes alguém para diante da vitrine, lembra do que não conseguiu a tempo e segue andando.' },
  acesa: { title: 'A luz continua acesa', text: 'O conselho discutiu até tarde e não chegou a um acordo. Metade da vila devia algo a {nome}, e a outra metade não esquecia.',
    job: 'Você continua na biblioteca, por mais um inverno. Depois, vão conversar de novo. Você apagou todas as velas, menos uma. Amanhã os anões trazem mais livros.' },
};

// O destino de cada morador, contado no final conforme o que você decidiu na visita.
// `other` vale para qualquer decisão que não esteja na lista.
const EPILOGUE = [
  { visit: 'liria1',
    sangue: 'Nina cresceu correndo. Toda primavera ela levava flores a Líria, que andava devagar e ria de tudo, com trinta anos e as mãos de uma avó.',
    gelo: 'Nina nunca mais falou, mas cobriu as paredes da forja de desenhos. No maior deles, uma moça de verde segurava um livro azul contra a noite.',
    averted: 'Nina sobreviveu sem a visão e aprendeu a reconhecer cada livro pelo cheiro.',
    other: 'A forja voltou a acender só no fim do inverno. O ferreiro passou a deixar uma cadeirinha vazia perto do fogo, e ninguém nunca perguntou por quê.' },
  { visit: 'tobias1', chamas: 'A tecelã recomeçou com um novelo emprestado. Tobias, que não chegava mais perto de velas, enrolava a lã para ela em silêncio.' },
  { visit: 'tobias2',
    dragao: 'O dragão Fumaça cresceu mais do que o porão, a casa e a praça. Mesmo assim, toda noite tentava dormir no colo de Tobias.',
    chapeu: 'Tobias virou o único menino da vila com um chapéu que espirrava. Um dia o chapéu ficou pequeno, e Valmusgo inteira fingiu surpresa ao ver o dragão.',
    averted: 'O filhote voltava da floresta de vez em quando, só para jantar. Tobias sempre deixava a janela aberta.',
    other: 'Tobias continuou deixando peixe defumado na janela do norte. Numa manhã, o peixe não estava mais lá, e a neve em volta tinha derretido.' },
  { visit: 'borin1', pedras: 'Orri aprendeu a entalhar sentado e fez um banco para a entrada da mina. Ninguém mais cantou lá embaixo.' },
  { visit: 'borin2',
    linhagem: 'Borin arrancou a primeira cerca com as próprias mãos. As outras a vila arrancou com ele. No lugar, puseram um marco com o nome da sua bisavó.',
    estradas: 'O mapa sem cercas ficou pendurado na mina. Um a um, os moradores foram vê-lo e voltaram para casa em silêncio.',
    averted: 'Borin nunca descobriu o que havia nas doze páginas que faltavam. Mas não parou de perguntar.',
    other: 'Borin seguiu pagando para entrar na própria casa. Cada moeda ele marcava com um risco, para quando alguém resolvesse fazer as contas.' },
  { visit: 'ismenia1', sussurros: 'O moinho parou. Ismênia ouvia o rio toda noite, à espera de uma voz que já tinha dito tudo.' },
  { visit: 'ismenia2a',
    raizes: 'O moinho parou. Ismênia lavou a panela sete vezes e nunca mais fez sopa.',
    espelho: 'Anselmo passou a tapar os espelhos da casa. Ismênia tinha a verdade que queria e descobriu que ela não fazia companhia.',
    luto: 'Anselmo pôs uma grade na ponte e o nome de Isaura nela. Ismênia passou por lá num domingo e, pela primeira vez, atravessou.',
    averted: 'Anselmo confessou ao conselho. Ismênia deixou o chapéu na ponte, onde Isaura gostava de sentar, e foi dormir.',
    other: 'Ismênia e Anselmo ainda não se falavam. Mas toda semana alguém deixava aranhas em caixinhas, a salvo, na grade da ponte.' },
  { visit: 'petunia3',
    paredes: 'Dona Petúnia pediu perdão de porta em porta, com um pão em cada mão. Quase todos aceitaram o pão.',
    corvos: 'Dona Petúnia ganhou um conselho só dela, de penas pretas, que se reunia às seis da manhã para discutir migalhas.',
    other: 'Dona Petúnia passou a pôr duas cadeiras na frente da padaria. Demorou, mas a segunda quase nunca ficava vazia.' },
  { visit: 'alaric2',
    yes: 'E o prefeito Alaric mandou emoldurar a lista de leitores. Desde então, em Valmusgo, lia-se com as cortinas fechadas.',
    refuse: 'E o prefeito Alaric nunca teve a sua lista. Encomendou mais um retrato, e a tinta, dizem, não queria secar.' },
];

// O que acontece quando se faz carinho no gato.
const CAT_LINES = [
  'Rrrrrrrr. Um livro na estante ao lado ronrona junto.',
  'Ele empurra a cabeça contra a sua mão, como quem carimba um documento.',
  'O gato pisca devagar. Entre gatos, isso é um contrato.',
  'Rrrrr. Por um instante, nenhuma decisão parece urgente.',
  'Ele finge que não gostou. Depois chega mais perto.',
  'Você encontra o ponto atrás da orelha. As velas brilham mais forte.',
  'O gato boceja. Tem hálito de peixe defumado e de segredo.',
];
