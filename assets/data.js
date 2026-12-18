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

/* Base da enquete (intenções de voto fictícias do portal) */
const ENQUETE_BASE = { amigo: 412, natsumi: 268, yachiru: 231, sparrow: 189 };

const MATERIAS = [
  /* ---------- POLÍTICA / ELEIÇÕES ---------- */
  { id: "eleicao-reta-final", cat: "eleicoes", destaque: true, tempo: "há 8 min",
    titulo: "Eleições em Issriel entram na reta final com quatro candidatos à Presidência",
    sub: "Amigo, Natsumi, Yachiru e Gehrman Sparrow intensificam agendas em meio à guerra civil e ao exame dos Pêndulos.",
    corpo: [
      "A campanha para a Presidência de Issriel entrou na reta final nesta semana com quatro candidatos na disputa: o presidente Amigo, que tenta a reeleição, Natsumi, Yachiru e Gehrman Sparrow. As eleições estão prestes a acontecer.",
      "O pleito ocorre num momento delicado. Há poucos meses estourou uma pequena guerra civil no país, e a população acompanha o debate eleitoral com atenção redobrada, sobretudo nas cidades mais próximas ao conflito.",
      "Cada campanha reforçou a presença em comícios, entrevistas e visitas a cidades. O portal preparou uma página para cada candidato, com propostas, agenda e apoiadores.",
      "Os eleitores ouvidos pela reportagem dizem que a guerra civil, a economia e a educação estão entre os temas que mais pesarão na decisão."
    ],
    citacao: ["Eu nunca vi uma eleição tão acompanhada na minha rua. Todo mundo tem uma opinião.", "Marlene Tavares, 54 anos, comerciante"] },

  { id: "enquete-portal", cat: "eleicoes", tempo: "há 40 min",
    titulo: "Enquete do portal: Amigo lidera, mas disputa tem três candidatos embolados atrás",
    sub: "Levantamento é uma enquete informal do G1 Issriel, sem valor científico, e pode ser respondida na página de eleições.",
    corpo: [
      "A enquete do G1 Issriel, que recebe votos de leitores do portal, mostra o presidente Amigo na liderança, seguido por Natsumi, Yachiru e Gehrman Sparrow.",
      "O portal reforça que a enquete não é pesquisa de opinião. Ela reflete apenas a participação dos leitores que decidiram votar, e não representa o conjunto dos eleitores do país.",
      "Os números são atualizados a cada novo voto na página de eleições."
    ],
    citacao: ["Enquete é só um termômetro. Quem decide é a urna.", "Prof. Dalton Rezende, cientista político"] },

  { id: "debate-propostas", cat: "eleicoes", tempo: "há 2 h",
    titulo: "Veja o que cada candidato propõe para a guerra civil, a economia e a educação",
    sub: "Portal reuniu as principais propostas gerais dos quatro nomes que disputam a Presidência.",
    corpo: [
      "Amigo defende a continuidade do que chama de projeto de Ordem e Progresso, com investimentos em educação e defesa.",
      "Natsumi promete agir com rapidez diante da interferência do céu e do inferno na terra e diz que criaturas malignas merecem alguma chance.",
      "Yachiru afirma que quer lidar com a guerra civil da forma mais pacífica possível, apostando em negociação e proteção a civis.",
      "Gehrman Sparrow aposta na gestão de negócios, no estímulo à mineração e na ampliação da oferta de energia."
    ],
    citacao: ["Cada um fala para o seu público, mas o eleitor quer saber de emprego e segurança.", "Helena Brandão, professora"] },

  { id: "natsumi-comicio", cat: "eleicoes", tempo: "há 3 h",
    titulo: "Natsumi faz comício e diz que criaturas malignas 'merecem alguma chance'",
    sub: "Candidata, apoiada pela família Nosuno, afirmou que lidará rapidamente com a interferência do céu e do inferno.",
    corpo: [
      "A candidata Natsumi reuniu apoiadores em um comício nesta semana e voltou a defender que criaturas malignas não são necessariamente más.",
      "Ela afirmou que, se eleita, vai lidar rapidamente com o céu e o inferno se metendo cada vez mais na terra.",
      "Aliados da família Nosuno estiveram presentes. A campanha classificou o evento como 'um grande encontro de respeito e união'."
    ],
    citacao: ["Ninguém nasce condenado. Todo mundo merece uma chance de provar quem é.", "Natsumi, candidata (em discurso)"] },

  { id: "yachiru-paz", cat: "eleicoes", tempo: "há 4 h",
    titulo: "Candidata mais jovem, Yachiru visita abrigos e defende saída pacífica para a guerra civil",
    sub: "Apoiada por Luci, candidata promete tratar o conflito pela via do diálogo.",
    corpo: [
      "A candidata Yachiru, a mais nova da disputa, cumpriu agenda em abrigos e hospitais nesta semana. Ela é apoiada por Luci.",
      "Em conversas com voluntários, a candidata afirmou que quer trazer mais paz e lidar com a guerra civil da forma mais pacífica possível.",
      "A campanha informou que a agenda segue com rodas de conversa com jovens nos próximos dias."
    ],
    citacao: ["Ela ouviu cada um de nós. Não parecia só campanha.", "Joaquim, 61 anos, voluntário de abrigo"] },

  { id: "sparrow-usina", cat: "eleicoes", tempo: "há 5 h",
    titulo: "Gehrman Sparrow visita usina de energia e fala em 'gestão de negócios avançados'",
    sub: "Candidato, dono de cassino e de minas, tem usina que fornece energia para parte do Oeste.",
    corpo: [
      "Gehrman Sparrow visitou a usina de energia de sua propriedade, que fornece eletricidade para uma parte do Oeste, e apresentou propostas na área de infraestrutura.",
      "O candidato, que também é dono de um cassino e de algumas minas de minérios, disse ter capacidade de gerir negócios avançados e afirmou que levará esse modelo ao governo.",
      "Apoiadores descrevem o candidato como responsável. Adversários evitam comentar a candidatura."
    ],
    citacao: ["Energia é o primeiro passo de qualquer progresso.", "Gehrman Sparrow, candidato"] },

  /* ---------- POLÍTICA / MANDATO ---------- */
  { id: "lei-kris", cat: "politica", destaque: true, tempo: "há 1 h",
    titulo: "Lei do presidente que restringe saída de Kris e seus Supervisores de Mygeeto segue polêmica",
    sub: "Medida exige permissão prévia para qualquer deslocamento fora da região; governo defende segurança, críticos falam em exagero.",
    corpo: [
      "A lei do atual presidente que impede Kris e seus Supervisores de saírem da região de Mygeeto sem permissão prévia continua gerando debate em Issriel.",
      "Em Mygeeto, onde Kris é considerado herói, moradores afirmam que a cidade, que antes tinha favelas e grande criminalidade, hoje não tem crime. Já em outras partes do país, muitos veem Kris como radical ou vilão.",
      "O governo defende que a lei é uma medida de segurança. Críticos dizem que a restrição limita a atuação dos Supervisores em um momento em que o país enfrenta uma guerra civil.",
      "O tema deve aparecer nos debates entre candidatos."
    ],
    citacao: ["Aqui em Mygeeto a gente dorme de porta aberta. Isso é fato.", "Seu Anselmo, 67 anos, morador de Mygeeto"] },

  { id: "aprovacao-amigo", cat: "politica", tempo: "há 6 h",
    titulo: "Aprovação do governo Amigo é alta, mas faixas no rosto alimentam dúvida de parte dos eleitores",
    sub: "Pesquisa informal ouviu moradores de várias cidades; muitos reconhecem competência, mas hesitam em votar novamente.",
    corpo: [
      "Moradores de diferentes cidades ouvidos pelo portal reconhecem a competência do presidente Amigo, mas parte deles diz ter dúvidas sobre repetir o voto.",
      "O motivo mais citado é o fato de o presidente usar faixas no rosto, o que, para alguns, o torna suspeito. Parte da população duvida de sua veracidade.",
      "Apoiadores respondem que os resultados falam por si, citando a economia e a educação."
    ],
    citacao: ["Ele é competente, ninguém nega. Mas eu queria ver o rosto dele.", "Rita Gomes, 39 anos, cabeleireira"] },

  { id: "congresso-orcamento", cat: "politica", tempo: "há 9 h",
    titulo: "Congresso aprova orçamento para manutenção de estradas e escolas técnicas",
    sub: "Texto prevê verba para obras em cidades do interior.",
    corpo: [
      "O Congresso aprovou nesta semana o orçamento para manutenção de estradas e funcionamento de escolas técnicas.",
      "Parlamentares disseram que o texto contempla cidades afastadas da capital.",
      "A matéria segue para sanção presidencial."
    ],
    citacao: ["O interior também precisa de estrada boa.", "Dep. Cláudio Arruda"] },

  /* ---------- SEGURANÇA / GUERRA ---------- */
  { id: "guerra-plantao", cat: "seguranca", destaque: true, ao_vivo: true, tempo: "AO VIVO",
    titulo: "PLANTÃO: guerra civil se concentra em Scalort, Vila Jorge, São Gonçalo e Boas Novas",
    sub: "Região fica na borda do país, longe da capital, com poucas regras e estilo velho oeste. Prefeito e autoridades pouco agiram.",
    corpo: [
      "Uma semana depois do ataque da Rebelião a uma base subterrânea dos Revolucionários, a guerra civil se concentrou em quatro cidades: Scalort, Vila Jorge, São Gonçalo e Boas Novas.",
      "A região fica distante da capital, na borda do país, e é descrita por moradores como um lugar de poucas regras, com estilo de velho oeste. O prefeito e as autoridades locais pouco agiram até aqui.",
      "O portal acompanha o caso em plantão e atualiza esta página conforme novas informações oficiais.",
      "Moradores relatam comércio de portas fechadas e ruas vazias ao anoitecer."
    ],
    citacao: ["A gente fecha a loja cedo. Ninguém sabe o que vem depois do pôr do sol.", "Edvaldo, 48 anos, dono de armazém em Scalort"] },

  { id: "ataque-base", cat: "seguranca", tempo: "há 1 semana",
    titulo: "Rebelião ataca base subterrânea dos Revolucionários e sai vitoriosa",
    sub: "Base de três grandes andares incluía prisões; ação marcou virada recente na guerra civil.",
    corpo: [
      "Há uma semana, a Rebelião atacou uma importante base subterrânea dos Revolucionários e saiu vitoriosa. A instalação tinha três grandes andares e continha prisões.",
      "A Rebelião, concentrada em Ryloth e arredores, luta por direitos iguais e liberdade para todas as raças, inclusive as consideradas malignas, e defende que ninguém deve ser caçado.",
      "Os Revolucionários, concentrados em Hoth e arredores, defendem o avanço tecnológico e biológico do país, com métodos pouco éticos.",
      "Os dois grupos lutam entre si e também contra o país."
    ],
    citacao: ["Foi uma noite longa. Só ouvíamos de longe.", "Morador de região próxima, que preferiu não se identificar"] },

  { id: "rebeliao-explicada", cat: "seguranca", tempo: "há 2 dias",
    titulo: "Entenda: quem são a Rebelião e os Revolucionários",
    sub: "Dois grupos, duas causas e uma guerra civil que estourou há poucos meses.",
    corpo: [
      "A Rebelião, concentrada em Ryloth e arredores, luta por direitos iguais e liberdade para todas as raças, inclusive as consideradas malignas. O grupo defende que ninguém deve ser caçado.",
      "Os Revolucionários, concentrados em Hoth e arredores, lutam pelo avanço tecnológico e biológico do país. Os métodos do grupo são considerados pouco éticos.",
      "Cada grupo tem uma causa distinta e ambos lutam entre si e contra o país."
    ],
    citacao: ["São duas causas muito diferentes. A pergunta é com que custo cada um quer chegar lá.", "Prof.ª Celina Duarte, historiadora"] },

  { id: "supervisores-divisao", cat: "seguranca", tempo: "há 3 dias",
    titulo: "Os Supervisores: de polícia armada unida a três grupos distintos",
    sub: "Com a morte do antigo líder em missão, grupo se dividiu entre Kris, Luci e Coçolove.",
    corpo: [
      "Os Supervisores eram antigamente um grupo unido, basicamente a Polícia Armada do país e órgão público de ordem e defesa dos civis. Eram liderados pelo antigo líder, com Coçolove como braço direito.",
      "Após a morte do antigo líder em uma fatalidade em missão, o grupo se dividiu em três: os Supervisores de Kris, os de Luci e os de Coçolove.",
      "Os de Kris têm base em Mygeeto e aplicam a lei com mão forte e justa. Os de Luci ficam em Bespin e são majoritariamente Aasimars. Os de Coçolove ficam em Resilia, na antiga base dos Supervisores unidos."
    ],
    citacao: ["Eram uma coisa só. Hoje a gente tem que saber a quem pedir ajuda.", "Cláudia Menezes, 45 anos, moradora de Resilia"] },

  { id: "kris-mygeeto", cat: "seguranca", tempo: "há 4 dias",
    titulo: "Mygeeto: cidade que era dominada pelo crime hoje vive sem criminalidade, dizem moradores",
    sub: "Supervisores de Kris aplicam a lei após julgamento simples e rápido; lema é 'para o mal não há continuação'.",
    corpo: [
      "Mygeeto, antes marcada por favelas e grande criminalidade, hoje não tem crime, segundo os moradores. Kris é visto como herói na cidade.",
      "Os Supervisores de Kris, de maioria humanos e de outras raças, aplicam a lei com mão forte e justa. Criminosos são mortos após um julgamento simples e rápido, e o lema conhecido do grupo é 'para o mal não há continuação'.",
      "Os Supervisores defendem quem consideram digno, independentemente de raça ou gênero.",
      "No restante do país, muitos veem Kris como radical ou vilão. Por lei do atual presidente, Kris e seus Supervisores não podem sair da região sem permissão prévia."
    ],
    citacao: ["Meu filho brinca na rua hoje. Antes eu não deixava nem na porta.", "Dona Lourdes, 58 anos, moradora de Mygeeto"] },

  { id: "luci-bespin", cat: "seguranca", tempo: "há 5 dias",
    titulo: "Luci, a Supervisora que 'desceu dos céus', é a figura mais bem vista do país",
    sub: "Base em Bespin tem maioria de Aasimars; líder prefere prender e só mata em último caso.",
    corpo: [
      "Luci ajudava o antigo líder dos Supervisores, desceu dos céus e hoje comanda o grupo de Bespin, formado majoritariamente por Aasimars, entre anjos e meio-anjos.",
      "Descrita como bondosa, carinhosa e organizada, Luci acredita em perdão e redenção. Prefere prender e só mata em último caso.",
      "Ela é muito bem vista em todo o país e apoia publicamente a candidata Yachiru."
    ],
    citacao: ["Ela prendeu meu irmão. Mas me visitou e explicou tudo. Quem faz isso?", "Marcos, 33 anos, morador de Bespin"] },

  { id: "colocolove-resilia", cat: "seguranca", tempo: "há 6 dias",
    titulo: "Coçolove aluga frota de golens como 'exército contratável' para cidades",
    sub: "Supervisores de Resilia trocam carne por tecnologia e controlam a maior parte das minas e fábricas.",
    corpo: [
      "Coçolove, que era o braço direito do antigo líder dos Supervisores, comanda hoje a base de Resilia, onde ficam os destroços da Torre de Babel.",
      "O grupo é formado majoritariamente por Máquinas, com um grande batalhão de Angelicais (golens de anjos) e Angelus (golens de anjos com mentes humanas que controlam os Angelicais).",
      "Coçolove ficou com a maior parte das minas e fábricas, troca carne por tecnologia e aluga sua frota como exército contratável para cidades."
    ],
    citacao: ["Eles cobram, mas cumprem. Para uma cidade pequena, é o que importa.", "Prefeito de município do interior"] },

  /* ---------- RELIGIÃO ---------- */
  { id: "sol-adam", cat: "religiao", destaque: true, tempo: "há 2 h",
    titulo: "Culto d'O Sol Mais Brilhante reúne multidão; Adam trata feridos e cuida de fiéis",
    sub: "Maior religião do país tem Adam, que para os fiéis é Deus e o sol.",
    corpo: [
      "A maior religião de Issriel, O Sol Mais Brilhante, reuniu milhares de fiéis em seu culto semanal. A religião é liderada por Adam, que para as pessoas é Deus e o sol.",
      "Adam trata ferimentos e cuida de pessoas, numa prática que lembra, em muitos aspectos, o cristianismo, mas com a figura do sol como centro.",
      "Os fiéis descrevem o líder como acolhedor e dizem que o culto é um momento de paz."
    ],
    citacao: ["Quando o sol nasce, eu me sinto cuidada.", "Dona Neide, 72 anos, fiel"] },

  { id: "crepusculo-amanises", cat: "religiao", tempo: "há 7 h",
    titulo: "Culto do Crepúsculo Lunar, de Amanises, lida especificamente com demônios",
    sub: "Religião trata do mesmo tema que O Sol Mais Brilhante e mantém relação de ajuda mútua.",
    corpo: [
      "O culto do Crepúsculo Lunar, liderado por Amanises, lida especificamente com demônios.",
      "As duas religiões tratam basicamente da mesma coisa e se ajudam. Adam e Amanises, porém, não se gostam e se aturam com brincadeiras e xingamentos leves.",
      "Fiéis dos dois lados dizem que a rivalidade é parte do charme da convivência."
    ],
    citacao: ["Eles se xingam, mas um nunca deixaria o outro na mão.", "Teodoro, 40 anos, frequentador dos dois cultos"] },

  /* ---------- CIÊNCIA ---------- */
  { id: "exame-pendulos", cat: "ciencia", destaque: true, tempo: "há 1 h",
    titulo: "Exame dos Pêndulos mobiliza candidatos de todo o país",
    sub: "Pêndulos são a união de vários grupos, divididos em níveis de 1 a 3 conforme influência e força.",
    corpo: [
      "O exame dos Pêndulos está em andamento e mobiliza participantes de várias partes do país.",
      "Os Pêndulos são a união de vários grupos, divididos de 1 a 3 de acordo com a influência e a força de cada um.",
      "A composição do nível 3 não é de conhecimento público."
    ],
    citacao: ["É um exame que muda a vida. Quem entra sabe que não tem volta.", "Participante que preferiu não se identificar"] },

  { id: "work-goblins", cat: "ciencia", tempo: "há 8 h",
    titulo: "Work, o orc de 9 metros, lidera vila de Goblins e intriga cientistas",
    sub: "Crescimento do líder amigável ainda não tem explicação conhecida.",
    corpo: [
      "Uma vila de Goblins é liderada por Work, um orc amigável que, por um fator desconhecido, cresceu até 9 metros de altura.",
      "Pesquisadores de universidades do país afirmam que a causa do crescimento é desconhecida e que o tema segue em estudo.",
      "Moradores da vila dizem que Work é gentil e cuida da comunidade."
    ],
    citacao: ["Ele cabe na vila, mas a gente precisa abaixar a cabeça quando ele ri!", "Gruk, morador da vila"] },

  { id: "feira-tecnologia", cat: "ciencia", tempo: "há 1 dia",
    titulo: "Feira de tecnologia em Resilia atrai estudantes e empresas",
    sub: "Evento tem exposição de máquinas, oficinas e palestras.",
    corpo: [
      "Resilia sediou nesta semana uma feira de tecnologia com exposição de máquinas, oficinas e palestras.",
      "Estudantes e empresas visitaram os estandes, e organizadores estimam grande público.",
      "A feira segue aberta ao público durante o fim de semana."
    ],
    citacao: ["Nunca tinha visto uma máquina de perto. Foi demais.", "Bia, 14 anos, estudante"] },

  /* ---------- ECONOMIA ---------- */
  { id: "economia-mercado", cat: "economia", tempo: "há 3 h",
    titulo: "Preço do minério sobe e cassino impulsiona turismo no Oeste",
    sub: "Mercado reage a demanda por energia e turismo de fim de ano.",
    corpo: [
      "O preço de minérios teve alta nesta semana, segundo operadores do mercado. A energia do Oeste segue estável.",
      "O turismo de fim de ano movimenta hotéis e restaurantes, e o cassino do candidato Gehrman Sparrow aparece entre os destinos mais procurados.",
      "Analistas afirmam que a economia segue estável e atribuem parte do bom momento ao governo."
    ],
    citacao: ["Dezembro é sempre bom pro comércio. Esse ano, melhor ainda.", "Valéria, 51 anos, dona de pousada"] },

  { id: "mercado-feira", cat: "economia", tempo: "há 10 h",
    titulo: "Preço do pão e do queijo sobe levemente nas feiras de Bespin",
    sub: "Comerciantes atribuem alta a maior procura nas festas.",
    corpo: [
      "Feirantes de Bespin relataram alta leve nos preços de pão e queijo.",
      "Segundo eles, a procura aumentou com a proximidade das festas de fim de ano.",
      "Consumidores recomendam pesquisar preços antes de comprar."
    ],
    citacao: ["Subiu pouco, mas a gente sente.", "Dona Ivone, 63 anos, cliente de feira"] },

  /* ---------- CIDADES ---------- */
  { id: "cidade-ryloth", cat: "cidades", tempo: "há 2 h",
    titulo: "Ryloth tem mercado cheio e movimento intenso no comércio de rua",
    sub: "Moradores aproveitam o clima ameno para as compras.",
    corpo: [
      "O centro de Ryloth registrou movimento intenso no comércio de rua neste fim de semana.",
      "O clima ameno ajudou a manter as ruas cheias, segundo comerciantes.",
      "A prefeitura afirma que o trânsito está sob controle."
    ],
    citacao: ["Domingo de mercado cheio é sempre bom sinal.", "Seu Ramiro, 59 anos, comerciante"] },

  { id: "cidade-hoth", cat: "cidades", tempo: "há 5 h",
    titulo: "Hoth registra madrugada fria e prefeitura recomenda agasalho",
    sub: "Temperatura caiu durante a noite; previsão é de dia de sol.",
    corpo: [
      "Hoth registrou uma madrugada fria nesta semana. A previsão é de sol ao longo do dia.",
      "A prefeitura recomendou que moradores saiam de casa agasalhados.",
      "O trânsito segue normal nas principais vias."
    ],
    citacao: ["Madrugada gelada, mas o dia vai ser bom.", "Gustavo, 29 anos, motorista de ônibus"] },

  { id: "cidade-bespin", cat: "cidades", tempo: "há 6 h",
    titulo: "Festa de fim de ano de Bespin terá feira, música e fogos de artifício",
    sub: "Evento é aberto ao público e deve atrair visitantes de cidades vizinhas.",
    corpo: [
      "Bespin prepara a tradicional festa de fim de ano com feira, música ao vivo e fogos de artifício.",
      "A organização espera receber visitantes de cidades vizinhas.",
      "A entrada é gratuita."
    ],
    citacao: ["É a festa que a cidade mais espera no ano.", "Luciana, 36 anos, organizadora"] },

  { id: "cidade-resilia", cat: "cidades", tempo: "há 1 dia",
    titulo: "Resilia mantém turismo ligado aos destroços da Torre de Babel",
    sub: "Visitantes percorrem arredores da antiga base dos Supervisores.",
    corpo: [
      "Os destroços da Torre de Babel, em Resilia, continuam atraindo visitantes à cidade.",
      "O local fica na antiga base dos Supervisores unidos, hoje sob o comando de Coçolove.",
      "Guias dizem que o movimento cresce nos fins de semana."
    ],
    citacao: ["Todo mundo quer tirar foto com a torre ao fundo.", "Rafael, 28 anos, guia de turismo"] },

  { id: "cidade-boas-novas", cat: "cidades", tempo: "há 1 dia",
    titulo: "Moradores de Boas Novas relatam rotina alterada pela proximidade do conflito",
    sub: "Escolas e comércio funcionam em horário reduzido.",
    corpo: [
      "Em Boas Novas, escolas e comércio funcionam em horário reduzido por causa da proximidade do conflito.",
      "Moradores pedem mais presença das autoridades na região.",
      "A cidade integra o grupo de quatro cidades onde a guerra civil se concentrou."
    ],
    citacao: ["A gente só quer voltar à vida normal.", "Dona Cleide, 55 anos, professora"] },

  { id: "cidade-trivia", cat: "cidades", tempo: "há 2 dias",
    titulo: "Abóbora gigante de 80 quilos vence concurso de feira em Vila Jorge",
    sub: "Produtor diz que segredo é 'paciência e muito sol'.",
    corpo: [
      "Uma abóbora de 80 quilos foi a grande vencedora do concurso de uma feira em Vila Jorge.",
      "O produtor afirma que o segredo é paciência e muito sol.",
      "A abóbora será exibida na praça da cidade durante a semana."
    ],
    citacao: ["Plantei com carinho. Ela retribuiu.", "Seu Benício, 70 anos, produtor"] },

  { id: "cidade-sao-goncalo", cat: "cidades", tempo: "há 2 dias",
    titulo: "Time de futebol amador de São Gonçalo vence torneio regional",
    sub: "Partida foi disputada em campo de terra batida.",
    corpo: [
      "O time amador de São Gonçalo venceu o torneio regional de futebol por 2 a 1.",
      "A partida foi disputada em campo de terra batida, com torcida animada.",
      "O capitão do time dedicou o troféu à cidade."
    ],
    citacao: ["Esse título é de todo mundo que ainda acredita na cidade.", "Capitão do time"] }
];

/* Previsão e cotações fictícias */
const TEMPO = [
  ["Capital", 24, "⛅"], ["Ryloth", 26, "☀️"], ["Hoth", 4, "❄️"], ["Mygeeto", 22, "☀️"],
  ["Bespin", 19, "☁️"], ["Resilia", 27, "🌤️"], ["Scalort", 31, "☀️"], ["Boas Novas", 29, "🌤️"]
];
const COTACOES = [
  ["Minério de ferro (t)", "182,40", "+1,2%"], ["Energia (MWh)", "96,10", "-0,3%"],
  ["Aço (t)", "410,00", "+0,6%"], ["Coroa x Ouro", "0,034", "-0,1%"]
];
