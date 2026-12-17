export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: [string, string][] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Novos produtos" | "Guias";
  date: string;
  readingMinutes: number;
  image: string;
  related: string[];
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "higpro-quimica-profissional-higitirso",
    title: "HIGPRO: a química profissional com a marca Higitirso",
    excerpt: "Detergentes para loiça, desengordurantes, multiusos, lavandaria e higiene das mãos, em embalagens de 5 litros. Conheça a nossa marca própria.",
    category: "Novos produtos",
    date: "2026-11-10",
    readingMinutes: 2,
    image: "/imagens/higitirso/higpro-gama.webp",
    related: ["quimica-profissional"],
    body: [
      { type: "p", text: "A HIGPRO é a marca de química profissional da Higitirso. Nasceu para responder ao que os nossos clientes mais nos pedem no dia a dia: detergentes eficazes, fáceis de usar e com um custo por utilização que compensa. Numa frase: limpam tudo à primeira." },
      { type: "h2", text: "O que inclui a gama" },
      { type: "list", items: [
        ["Cozinha", "detergentes concentrados para lavagem manual de loiça (incluindo um neutro e um com aloé vera), detergente para lavagem automática, secante e abrilhantador, e desengordurantes alcalinos e multiusos."],
        ["Limpeza geral", "os multiusos perfumados LG, em várias fragrâncias (Limão, Lavanda, Floral, Montanha, Fresh…), multiusos amoniacal, multiusos com bioálcool, detergente para pavimentos delicados, limpa-vidros e detergente clorado em gel."],
        ["Lavandaria", "detergente líquido para lavagem automática da roupa e amaciadores perfumados, também em versão concentrada."],
        ["Higiene pessoal", "sabonete líquido para as mãos."],
      ] },
      { type: "h2", text: "Pensada para uso profissional" },
      { type: "p", text: "Todos os produtos HIGPRO vêm em embalagens de 5 litros: um formato pensado para quem gasta todos os dias, mais prático de armazenar e de repor do que as embalagens pequenas." },
      { type: "h2", text: "Com acompanhamento" },
      { type: "p", text: "Por ser uma marca nossa, conhecemos cada produto do primeiro ao último litro. Dizemos-lhe qual usar em cada superfície, como o dosear e como encaixa no resto da sua rotina de limpeza." },
      { type: "p", text: "Quer experimentar a HIGPRO no seu espaço? Peça-nos uma proposta e indique os produtos que usa hoje: dizemos-lhe o equivalente HIGPRO para cada um." },
    ],
  },
  {
    slug: "produto-profissional-nao-e-produto-mais-agressivo",
    title: "Produto profissional não é o mesmo que produto mais agressivo",
    excerpt: "Muita gente associa «profissional» a «mais forte». Na verdade, um bom produto profissional é o que limpa bem na dose certa, sem estragar superfícies nem pôr em risco quem o usa.",
    category: "Guias",
    date: "2026-11-06",
    readingMinutes: 2,
    image: "/imagens/banco/limpeza-luvas.webp",
    related: ["quimica-profissional", "material-de-limpeza"],
    body: [
      { type: "p", text: "É uma ideia comum: se é profissional, é mais forte, e se é mais forte, limpa melhor. Não é bem assim. O que distingue um produto profissional é ter sido formulado para um uso concreto, com resultados constantes e uma dose definida, e não ser mais agressivo." },
      { type: "h2", text: "O que faz um produto ser profissional" },
      { type: "list", items: [
        ["Uma função clara", "desengordurar, desinfetar, lavar loiça ou roupa, limpar vidros, cada uma com a sua fórmula."],
        ["Uma dose indicada", "muitos vêm concentrados e diluem-se em água, o que baixa o custo por utilização."],
        ["Informação técnica", "rótulo, ficha técnica e ficha de dados de segurança, com o modo de usar e os cuidados a ter."],
        ["Formatos profissionais", "pensados para quem gasta todos os dias, como as embalagens de 5 litros."],
      ] },
      { type: "h2", text: "Mais forte não é melhor" },
      { type: "p", text: "Usar um produto mais agressivo do que a tarefa pede, ou pôr mais produto do que a dose indicada, não limpa melhor. Pode estragar superfícies e materiais, deixar resíduos que obrigam a enxaguar mais e aumentar os riscos para quem limpa e para quem usa o espaço. E gasta-se mais produto sem necessidade." },
      { type: "h2", text: "O produto certo para cada tarefa" },
      { type: "p", text: "Para a gordura de uma cozinha, um desengordurante; para o dia a dia de pavimentos e superfícies, um multiusos; para as zonas que precisam de desinfeção, um produto indicado para isso. Cada um na dose certa e com o tempo de contacto que o rótulo indica." },
      { type: "p", text: "Na Higitirso ajudamos a escolher o produto certo para cada tarefa e explicamos como o dosear. Diga-nos o que limpa e com que frequência: preparamos uma proposta à medida." },
    ],
  },
  {
    slug: "como-escolher-toalhas-de-mao",
    title: "Como escolher as toalhas de mão certas para cada casa de banho",
    excerpt: "Zig-zag, rolo autocorte ou rolo de mãos? O formato certo depende do movimento, do dispensador e do custo por utilização. Um guia rápido para acertar à primeira.",
    category: "Guias",
    date: "2026-11-03",
    readingMinutes: 2,
    image: "/imagens/blog/toalhas.webp",
    related: ["papel", "dispensadores"],
    body: [
      { type: "p", text: "As toalhas de mão estão entre os consumíveis que mais pesam na despesa de higiene de um espaço profissional, e entre os que mais se notam quando faltam. Escolher bem o formato faz diferença no consumo, na imagem da casa de banho e no trabalho de quem repõe." },
      { type: "h2", text: "Os formatos mais comuns" },
      { type: "list", items: [
        ["Zig-zag", "as toalhas dobradas saem uma a uma do dispensador, repõem-se facilmente e funcionam bem em casas de banho com movimento moderado, como escritórios e clínicas."],
        ["Rolo autocorte", "o dispensador corta sempre a folha com o mesmo tamanho, o que ajuda a controlar o consumo em espaços com muito movimento."],
        ["Rolo de mãos", "rolos de maior capacidade, que pedem menos reposições e servem bem cozinhas, oficinas e zonas de trabalho."],
      ] },
      { type: "h2", text: "O que ter em conta" },
      { type: "list", items: [
        ["Movimento", "quantas pessoas usam a casa de banho por dia, e a que horas há mais gente."],
        ["Dispensador", "o papel tem de servir no dispensador que já tem, ou então compensa trocar os dois ao mesmo tempo."],
        ["Folha", "uma toalha que seca bem à primeira evita que se tirem duas ou três."],
        ["Custo por utilização", "compare o preço por toalha usada, não o preço da caixa."],
      ] },
      { type: "h2", text: "Dispensador e papel: escolher em conjunto" },
      { type: "p", text: "Um dispensador fechado protege o papel da humidade e da sujidade e ajuda a controlar o consumo. Quando o papel e o dispensador vêm do mesmo fornecedor, a compatibilidade fica garantida e a reposição é mais simples." },
      { type: "p", text: "Na Higitirso trabalhamos papel profissional de marcas como a Amoos e a Renova, e dispensadores de toalhas zig-zag e de rolo de mãos, em branco ou em preto. Diga-nos quantas pessoas usam o espaço e que dispensadores tem: ajudamos a escolher." },
    ],
  },
  {
    slug: "plano-de-limpeza-cozinha-profissional",
    title: "Higiene na cozinha profissional: o essencial de um plano de limpeza",
    excerpt: "O que limpar, quando e com que produto. Os princípios de um plano de limpeza que ajuda a cumprir as regras de segurança alimentar sem complicar o dia a dia da equipa.",
    category: "Guias",
    date: "2026-10-27",
    readingMinutes: 2,
    image: "/imagens/ambiente/restauracao.webp",
    related: ["quimica-profissional", "protecao-individual", "descartaveis"],
    body: [
      { type: "p", text: "Numa cozinha profissional, a limpeza não é uma tarefa de fim de dia: faz parte da segurança alimentar. As regras europeias de higiene dos géneros alimentícios obrigam quem trabalha com alimentos a ter procedimentos baseados nos princípios HACCP, e a limpeza é uma parte central desses procedimentos." },
      { type: "h2", text: "Um plano de limpeza responde a quatro perguntas" },
      { type: "list", items: [
        ["O quê", "cada superfície, equipamento e utensílio da cozinha."],
        ["Quando", "depois de cada uso, no fim do turno, todas as semanas ou todos os meses."],
        ["Como e com quê", "o produto, a dose e o método para cada caso."],
        ["Quem", "a pessoa responsável, e o registo de que ficou feito."],
      ] },
      { type: "h2", text: "Limpar e desinfetar não é o mesmo" },
      { type: "p", text: "Limpar é retirar a sujidade e a gordura; desinfetar é reduzir os microrganismos que ficam. A desinfeção só resulta numa superfície limpa, por isso a ordem conta: primeiro o detergente ou o desengordurante, depois o enxaguamento e, onde for preciso, o desinfetante, respeitando o tempo de contacto indicado no rótulo." },
      { type: "h2", text: "Os produtos de base" },
      { type: "list", items: [
        ["Loiça", "detergente para lavagem manual e, se houver máquina, detergente e abrilhantador para lavagem automática."],
        ["Gordura", "desengordurante para fornos, placas, exaustores e superfícies com gordura."],
        ["Desinfeção", "um detergente desinfetante indicado para superfícies em contacto com alimentos."],
        ["Mãos", "sabonete para as mãos, toalhas de papel e luvas descartáveis junto às zonas de preparação."],
      ] },
      { type: "p", text: "Use sempre os produtos como indicam o rótulo e a ficha técnica, e tenha à mão as fichas de dados de segurança: são a referência para a dose, o tempo de contacto e os cuidados de manuseamento." },
      { type: "p", text: "A linha HIGPRO tem detergentes para lavagem manual e automática de loiça, secante e abrilhantador e desengordurantes para cozinha. Fale connosco e montamos o conjunto certo para a sua cozinha." },
    ],
  },
  {
    slug: "luvas-descartaveis-nitrilo-ou-vinil",
    title: "Luvas descartáveis: nitrilo ou vinil?",
    excerpt: "Os dois materiais mais usados nas luvas descartáveis servem para coisas diferentes. Saiba qual escolher para a cozinha, a limpeza e a saúde.",
    category: "Guias",
    date: "2026-10-20",
    readingMinutes: 2,
    image: "/imagens/blog/luvas.webp",
    related: ["protecao-individual"],
    body: [
      { type: "p", text: "As luvas descartáveis estão em todo o lado: na cozinha, na limpeza, nos cuidados de saúde e na indústria. Mas nem todas servem para tudo. O material, a espessura e o tamanho fazem diferença na proteção e no conforto de quem as usa." },
      { type: "h2", text: "Nitrilo" },
      { type: "p", text: "O nitrilo é uma borracha sintética, resistente a perfurações e a muitos produtos químicos. Não tem látex, por isso não causa as alergias associadas ao látex natural. Adapta-se bem à mão e mantém a sensibilidade, o que o torna a escolha mais versátil: cozinha, limpeza com produtos químicos, cuidados de saúde e trabalho técnico." },
      { type: "p", text: "As versões texturizadas e mais grossas dão mais aderência e resistência para trabalho exigente, como limpezas pesadas ou o manuseamento de peças." },
      { type: "h2", text: "Vinil" },
      { type: "p", text: "O vinil é mais económico e também não tem látex. É menos elástico e menos resistente do que o nitrilo, por isso serve sobretudo para tarefas curtas e de baixo risco, em que as luvas se trocam muitas vezes: servir, embalar ou limpezas rápidas." },
      { type: "h2", text: "Como escolher" },
      { type: "list", items: [
        ["Alimentos", "use luvas indicadas para esse fim (confirme na embalagem ou na ficha técnica)."],
        ["Química de limpeza", "prefira o nitrilo."],
        ["Tarefas rápidas", "para trocas frequentes, o vinil pode chegar."],
        ["Tamanho", "luvas largas escorregam e luvas apertadas rasgam com facilidade."],
      ] },
      { type: "p", text: "Temos luvas de nitrilo azuis e pretas, texturizadas e extra grossas, luvas de vinil e luvas multiusos reutilizáveis. Diga-nos para que tarefa são e ajudamos a escolher." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("pt-PT", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
