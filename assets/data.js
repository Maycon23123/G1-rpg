/* Dados do portal G1 Issriel — conteúdo fictício de campanha de RPG */
const CATS = {
  politica:  { nome: "Política",              cor: ["#b3120a", "#e8473a"], icone: "🏛️" },
  economia:  { nome: "Economia",              cor: ["#0b6b3a", "#35b56d"], icone: "💰" },
  cidades:   { nome: "Cidades",               cor: ["#1b5fa8", "#5aa5e6"], icone: "🏙️" },
  seguranca: { nome: "Segurança",             cor: ["#3b3b4f", "#7a7a99"], icone: "🛡️" },
  religiao:  { nome: "Religião",              cor: ["#c27a00", "#ffc43d"], icone: "☀️" },
  ciencia:   { nome: "Ciência e Tecnologia",  cor: ["#6a2fb0", "#a874e8"], icone: "🔬" },
  eleicoes:  { nome: "Eleições",              cor: ["#a0124f", "#e0558f"], icone: "🗳️" }
};

const CANDIDATOS = {
  amigo: {
    foto: "assets/img/amigo.jpg", fotoPos: "center",
    nome: "Amigo", cargo: "Presidente da República — candidato à reeleição", icone: "🤝", cor: ["#b3120a", "#e8473a"],
    slogan: "Ordem e Progresso. De novo.",
    perfil: "Atual presidente de Issriel, Amigo é conhecido por discursos que movem multidões e por usar faixas no rosto, marca registrada que divide opiniões. Busca o segundo mandato apoiado na imagem de competência administrativa.",
    propostas: [
      "Continuar o investimento em educação, com novas escolas técnicas nas cidades do interior.",
      "Ampliar a defesa do país contra criaturas mágicas e não mágicas.",
      "Manter a política econômica que, segundo o governo, fortaleceu o comércio e a indústria.",
      "Seguir tratando a guerra civil com firmeza, preservando a ordem nas cidades."
    ],
    agenda: [
      ["Sábado", "Comício na capital"],
      ["Domingo", "Visita a feira de tecnologia em Resilia"],
      ["Terça", "Encontro com professores em Bespin"],
      ["Quinta", "Ato de campanha em Mygeeto"]
    ],
    apoiadores: ["Base governista no Congresso", "Associações de comerciantes", "Sindicatos de professores"]
  },
  natsumi: {
    foto: "assets/img/natsumi.jpg", fotoPos: "center",
    nome: "Natsumi", cargo: "Candidata à Presidência da República", icone: "🌸", cor: ["#a0124f", "#e0558f"],
    slogan: "Respeito não se pede, se conquista.",
    perfil: "Esposa de Satoshi e apoiada pela família Nosuno, Natsumi é descrita por aliados como uma mulher de respeito e forte. Diz que, se eleita, lidará rapidamente com o céu e o inferno se metendo cada vez mais na terra, e defende que criaturas malignas não são necessariamente más e merecem alguma chance.",
    propostas: [
      "Agir com rapidez diante da interferência do céu e do inferno nos assuntos da terra.",
      "Garantir que criaturas consideradas malignas tenham direito a uma chance.",
      "Fortalecer a diplomacia como primeiro recurso diante de conflitos.",
      "Ampliar o diálogo entre as religiões e o poder público."
    ],
    agenda: [
      ["Sexta", "Encontro com lideranças em Bespin"],
      ["Sábado", "Caminhada em Vila Jorge"],
      ["Segunda", "Entrevista a rádio de Hoth"],
      ["Quarta", "Debate com estudantes na capital"]
    ],
    apoiadores: ["Família Nosuno", "Satoshi", "Movimentos pela convivência entre raças"]
  },
  yachiru: {
    foto: "assets/img/yachiru.jpg", fotoPos: "top",
    nome: "Yachiru", cargo: "Candidata à Presidência da República", icone: "🕊️", cor: ["#1b5fa8", "#5aa5e6"],
    slogan: "A paz também é uma estratégia.",
    perfil: "A mais jovem entre os candidatos, Yachiru é descrita como bondosa e conta com o apoio de Luci. Quer trazer mais paz ao país e lidar com a guerra civil da forma mais pacífica possível.",
    propostas: [
      "Tratar a guerra civil pela via pacífica, priorizando a negociação.",
      "Proteger os civis das cidades afetadas pelo conflito.",
      "Dar espaço à juventude na política e nos serviços públicos.",
      "Incentivar a redenção e a reintegração em vez da punição como regra."
    ],
    agenda: [
      ["Sexta", "Roda de conversa com jovens em Bespin"],
      ["Sábado", "Feira de propostas na capital"],
      ["Terça", "Visita a abrigos em Boas Novas"],
      ["Quinta", "Entrevista em programa de TV regional"]
    ],
    apoiadores: ["Luci", "Coletivos de jovens", "Voluntários de abrigos e hospitais"]
  },
  sparrow: {
    foto: "assets/img/sparrow.jpg", fotoPos: "top",
    nome: "Gehrman Sparrow", cargo: "Candidato à Presidência da República", icone: "🎩", cor: ["#3b3b4f", "#7a7a99"], 
    slogan: "Gestão que funciona. Negócio que cresce.",
    perfil: "Elegante e de fala calculada, Gehrman Sparrow é dono de um cassino e de algumas minas de minérios, além de uma usina de energia que abastece parte do Oeste. Apoiado por figuras importantes, apresenta-se como um gestor responsável, capaz de conduzir negócios avançados.",
    propostas: [
      "Ampliar a oferta de energia para outras regiões do país.",
      "Estimular a mineração e o turismo como motores da economia.",
      "Profissionalizar a gestão pública com metas e indicadores.",
      "Atrair investimentos para as cidades distantes da capital."
    ],
    agenda: [
      ["Sábado", "Jantar com empresários"],
      ["Domingo", "Visita à usina de energia do Oeste"],
      ["Terça", "Coletiva de imprensa na capital"],
      ["Quinta", "Encontro com mineradores"]
    ],
    apoiadores: ["Setor empresarial", "Associações de mineradores", "Figuras importantes da economia"]
  }
};


/* Textos longos dos perfis dos candidatos */
CANDIDATOS.amigo.historia = [
  "Amigo chegou à Presidência com fama de homem cativante, capaz de reunir multidões apenas com a voz. Seus discursos, geralmente improvisados e cheios de frases curtas, viraram marca do governo. Em eventos públicos, é comum ver a plateia repetir o lema Ordem e Progresso em coro, e há quem diga que o presidente sabe o nome de metade das pessoas que cumprimenta.",
  "Seu traço mais comentado é o uso de faixas no rosto. A imagem divide opiniões: para apoiadores, é uma característica pessoal sem importância; para parte da população, é motivo de desconfiança. Mesmo entre os que duvidam, poucos negam que o governo foi competente. A dúvida de quem vota é se a competência basta.",
  "Assessores contam que o presidente acorda cedo, lê relatórios de madrugada e costuma receber prefeitos de cidades pequenas sem hora marcada. Em viagens, gosta de parar em padarias de beira de estrada, onde pede café e conversa com os fregueses. Aliados dizem que esse é o seu jeito de medir o humor do país.",
  "Na campanha pela reeleição, Amigo tem apostado em encontros em escolas, feiras e praças. Evita comícios muito longos e costuma encerrar seus discursos com uma promessa curta: continuar o que foi começado. Adversários o acusam de falar pouco sobre o futuro, o que ele responde dizendo que “o futuro é feito do que se entrega hoje”."
];
CANDIDATOS.natsumi.historia = [
  "Natsumi é descrita por aliados como uma mulher de respeito e forte, o tipo de pessoa que entra num recinto e muda o clima sem precisar levantar a voz. Esposa de Satoshi, conta com o apoio da família Nosuno, que abriu portas para a candidatura em várias cidades.",
  "Em entrevistas, ela costuma falar devagar e escolher bem as palavras. Diz que sua candidatura nasce da vontade de lidar com o céu e o inferno se metendo cada vez mais na terra e de dar a criaturas malignas uma chance, por não acreditar que sejam necessariamente más. A posição é bem recebida por apoiadores, mas desperta cautela em parte do eleitorado.",
  "Nos bastidores, a campanha é descrita como organizada e discreta. Voluntários contam que a candidata gosta de ler as cartas enviadas por eleitores e responde a algumas pessoalmente. Em um comício, parou o discurso para ajudar uma senhora que havia passado mal na multidão.",
  "Em seus eventos, o clima é de seriedade. Natsumi costuma agradecer a cada apoiador pelo nome quando possível e termina os discursos com a frase “respeito não se pede, se conquista”, que virou slogan da campanha."
];
CANDIDATOS.yachiru.historia = [
  "A candidata mais jovem da disputa, Yachiru é descrita como bondosa e atenta. Sua campanha foge do estilo tradicional: em vez de grandes palcos, ela prefere rodas de conversa, visitas a abrigos e encontros em salões paroquiais, onde ouve os moradores antes de falar.",
  "Apoiada por Luci, a candidata herdou parte da boa imagem da Supervisora. Em eventos, é comum que eleitores a procurem para dizer que votam nela por causa disso. Yachiru costuma responder agradecendo, mas lembrando que quer ser avaliada por suas propostas.",
  "Quer lidar com a guerra civil da forma mais pacífica possível. Diz que a violência só gera mais violência e que a prioridade deve ser proteger quem está no meio do conflito. Em visitas a Boas Novas, anotou em uma caderneta pedidos de moradores como iluminação, merenda e consertos de telhados.",
  "A equipe é formada em grande parte por jovens voluntários. Eles contam que a candidata chega cedo, ajuda a montar cadeiras e é a última a ir embora. Adversários dizem que lhe falta experiência; ela rebate que a juventude é o que permite enxergar o país com olhos novos."
];
CANDIDATOS.sparrow.historia = [
  "Elegante e de fala calculada, Gehrman Sparrow é dono de um cassino e de algumas minas de minérios, além de uma usina de energia que fornece eletricidade a parte do Oeste. Apoiadores o descrevem como responsável e capaz de gerir negócios avançados, e é nessa imagem que a campanha se apoia.",
  "Costuma aparecer em público de terno impecável e chapéu de aba curta. Em entrevistas, fala com educação e evita improvisos. Assessores contam que ele chega aos compromissos com dez minutos de antecedência e anota tudo em um pequeno caderno de capa preta.",
  "Sua campanha foca em temas de infraestrutura e economia: ampliar a energia, estimular a mineração e o turismo e atrair investimentos para as cidades afastadas. Críticos questionam se um empresário do ramo de cassinos seria o perfil ideal para governar, enquanto defensores lembram que o candidato gera empregos e administra bem seus negócios.",
  "Nos eventos, o clima é sóbrio. Há jantares com empresários, encontros com mineradores e visitas a instalações de energia. O candidato costuma encerrar suas falas com a frase “gestão que funciona”, repetida por seus apoiadores em cartazes discretos."
];

/* Base da enquete (intenções de voto fictícias do portal) */
const ENQUETE_BASE = { amigo: 412, natsumi: 268, yachiru: 231, sparrow: 189 };

/* Previsão e cotações fictícias */
const TEMPO = [
  ["Capital", 24, "⛅"], ["Ryloth", 26, "☀️"], ["Hoth", 4, "❄️"], ["Mygeeto", 22, "☀️"],
  ["Bespin", 19, "☁️"], ["Resilia", 27, "🌤️"], ["Scalort", 31, "☀️"], ["Boas Novas", 29, "🌤️"]
];
const COTACOES = [
  ["Minério de ferro (t)", "182,40", "+1,2%"], ["Energia (MWh)", "96,10", "-0,3%"],
  ["Aço (t)", "410,00", "+0,6%"], ["Coroa x Ouro", "0,034", "-0,1%"]
];
