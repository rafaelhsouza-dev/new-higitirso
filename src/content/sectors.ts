export type SectorArea = { title: string; text: string; items: string[]; image?: string };

export type Sector = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  image: string;
  title: string;
  intro: string;
  areas: SectorArea[];
  why: { title: string; text: string }[];
};

const why = (acompanhamento: string, entregas: string, docs = "Fichas técnicas e de dados de segurança disponíveis para consulta.") => [
  { title: "Acompanhamento especializado", text: acompanhamento },
  { title: "Apoio técnico incluído", text: "Instalação e manutenção de doseadores e dispensadores, sem custos adicionais." },
  { title: "Entregas rápidas", text: entregas },
  { title: "Documentação técnica", text: docs },
];

const especializadas = (text: string, items?: string[]): SectorArea => ({
  title: "Soluções especializadas",
  text,
  items: items ?? ["Sistemas de doseamento", "Instalação e manutenção gratuitas", "Detergentes ultraconcentrados", "Aromatização profissional", "Neutralizadores de odores"],
});

export const sectors: Sector[] = [
  {
    slug: "instituicoes-sociais",
    name: "Instituições sociais",
    short: "Lares, centros de dia e IPSS: higiene que protege quem é mais vulnerável.",
    icon: "HeartHandshake",
    image: "/imagens/setores/instituicoes.webp",
    title: "Higiene que protege os utentes.",
    intro:
      "Em lares, centros de dia e outras instituições sociais, a higiene faz parte do cuidado: protege a saúde, a segurança e o bem-estar dos utentes, que, sendo idosos ou dependentes, são mais vulneráveis a infeções. Ajudamos a prevenir a contaminação cruzada nos espaços partilhados e a tornar as rotinas de limpeza mais eficientes, com menos desperdício.",
    areas: [
      { title: "Limpeza e higienização de espaços", text: "Quartos, corredores e áreas comuns limpos todos os dias, com especial atenção às superfícies de contacto frequente, para proteger os utentes mais vulneráveis.", items: ["Detergentes para pavimentos", "Desinfetantes de superfícies", "Limpa-vidros e multiusos", "Materiais e equipamentos de limpeza"] },
      { title: "Higiene de cozinhas e áreas alimentares", text: "Segurança alimentar na preparação das refeições: prevenir a contaminação cruzada e remover gorduras e resíduos alimentares.", items: ["Desengordurantes", "Detergentes para loiça", "Abrilhantadores", "Desinfetantes para superfícies alimentares", "Produtos para higiene das mãos", "Rolos industriais de papel"], image: "/imagens/setores/instituicoes-1.webp" },
      { title: "Instalações sanitárias e consumíveis de higiene", text: "Casas de banho bem higienizadas e confortáveis para os utentes, com a reposição regular dos consumíveis.", items: ["Detergentes sanitários e anticalcários", "Papel higiénico", "Toalhas de mãos", "Sabonetes e produtos de higiene pessoal", "Dispensadores"], image: "/imagens/setores/instituicoes-2.webp" },
      { title: "Lavandaria", text: "Roupa de cama, toalhas e vestuário lavados com frequência, com as nódoas difíceis removidas e os tecidos conservados por mais tempo.", items: ["Detergentes para roupa", "Detergentes enzimáticos", "Desengordurantes têxteis", "Branqueadores e tira-nódoas", "Amaciadores"], image: "/imagens/setores/instituicoes-3.webp" },
      { title: "Gestão de resíduos e materiais descartáveis", text: "Resíduos bem geridos e materiais de proteção sempre disponíveis, adequados a cada tarefa e a cada cuidado prestado aos utentes.", items: ["Sacos do lixo", "Luvas de vinil e nitrilo", "Vestuário descartável"] },
      especializadas("Sistemas de doseamento que otimizam o consumo de detergentes e controlo de odores para espaços mais confortáveis."),
    ],
    why: why("Aconselhamento personalizado e apoio pós-venda, adaptados às necessidades de cada instituição.", "Reposição rápida dos produtos essenciais às rotinas da instituição."),
  },
  {
    slug: "educacao",
    name: "Educação",
    short: "Escolas, creches e jardins de infância: espaços partilhados limpos e seguros todos os dias.",
    icon: "GraduationCap",
    image: "/imagens/setores/educacao.webp",
    title: "Escolas limpas, alunos protegidos.",
    intro:
      "Nas escolas, creches e jardins de infância, a higiene protege a saúde e o bem-estar de alunos e profissionais. Com tanta gente a circular e a partilhar salas, cantinas e casas de banho, é essencial travar a propagação de infeções, com rotinas de limpeza eficientes e uma gestão responsável dos recursos.",
    areas: [
      { title: "Limpeza e higienização de espaços", text: "Salas de aula, corredores e espaços comuns higienizados todos os dias, com especial atenção às superfícies de contacto frequente, como mesas, cadeiras e maçanetas.", items: ["Detergentes para pavimentos", "Desinfetantes de superfícies", "Limpa-vidros e multiusos", "Materiais e equipamentos de limpeza", "Sacos do lixo"], image: "/imagens/setores/educacao-0.webp" },
      { title: "Higiene de cozinhas e cantinas", text: "Segurança alimentar nas cantinas escolares, da preparação e confeção das refeições à higienização dos equipamentos e dos espaços de serviço.", items: ["Desengordurantes", "Detergentes para loiça", "Abrilhantadores", "Desinfetantes para superfícies alimentares", "Produtos para higiene das mãos", "Rolos industriais de papel", "Guardanapos", "Luvas descartáveis"], image: "/imagens/setores/educacao-1.webp" },
      { title: "Instalações sanitárias e consumíveis de higiene", text: "Casas de banho limpas e consumíveis essenciais sempre disponíveis, para promover bons hábitos de higiene entre os alunos.", items: ["Detergentes sanitários e anticalcários", "Papel higiénico", "Toalhas de mãos", "Gel das mãos", "Dispensadores"], image: "/imagens/setores/educacao-2.webp" },
      { title: "Lavandaria", text: "Roupa de cama, toalhas e outros têxteis lavados com regularidade, sobretudo em creches e jardins de infância, onde se usam todos os dias.", items: ["Detergentes para roupa", "Amaciadores", "Branqueadores", "Produtos para remoção de nódoas"] },
      especializadas("Sistemas concentrados que reduzem o desperdício e controlam os consumos, com aromatização e neutralização de odores nos espaços comuns."),
    ],
    why: why("Aconselhamento para os espaços escolares, com apoio próximo antes e depois da compra.", "Abastecimento rápido para responder às necessidades das escolas."),
  },
  {
    slug: "hotelaria",
    name: "Hotelaria",
    short: "Hotéis e alojamento: quartos, casas de banho, cozinha e lavandaria ao nível que o hóspede espera.",
    icon: "BedDouble",
    image: "/imagens/setores/hotelaria.webp",
    title: "Quartos prontos, hóspedes satisfeitos.",
    intro:
      "Na hotelaria, a limpeza faz parte da experiência do hóspede. Os padrões de apresentação e conforto são elevados, os quartos têm de ficar prontos depressa e bem, e os custos operacionais contam. Ajudamos a manter tudo impecável, com rotinas mais eficientes e consumos controlados.",
    areas: [
      { title: "Limpeza e higienização de quartos e áreas comuns", text: "Quartos, receções, corredores e áreas comuns limpos e cuidados, com uma apresentação consistente e rotinas de limpeza mais eficientes.", items: ["Detergentes para pavimentos", "Desinfetantes de superfícies", "Limpa-vidros e multiusos", "Materiais e equipamentos de limpeza", "Sacos do lixo"], image: "/imagens/setores/hotelaria-0.webp" },
      { title: "Higiene de instalações sanitárias", text: "Casas de banho dos quartos e dos espaços comuns sem calcário, com as superfícies higienizadas e os consumíveis sempre repostos.", items: ["Detergentes sanitários e anticalcários", "Papel higiénico", "Toalhas de mãos", "Gel das mãos", "Dispensadores"], image: "/imagens/setores/hotelaria-1.webp" },
      { title: "Higiene de cozinhas e áreas alimentares", text: "Segurança alimentar nas cozinhas e nos serviços de pequeno-almoço e restauração, com equipamentos, utensílios e superfícies bem higienizados.", items: ["Desengordurantes", "Detergentes para loiça", "Abrilhantadores", "Desinfetantes para superfícies alimentares", "Produtos para higiene das mãos", "Rolos industriais de papel", "Luvas descartáveis"] },
      { title: "Limpeza de bares e zonas de serviço", text: "Balcões, superfícies e áreas de serviço limpos, com uma apresentação cuidada dos espaços e dos consumíveis à disposição dos hóspedes.", items: ["Detergentes multiusos", "Desinfetantes de superfícies", "Guardanapos de papel"], image: "/imagens/setores/hotelaria-3.webp" },
      { title: "Lavandaria", text: "Lençóis, toalhas e outros têxteis lavados com frequência, a conciliar a remoção de nódoas com a conservação dos tecidos e a eficiência das lavagens.", items: ["Detergentes para roupa", "Detergentes enzimáticos", "Branqueadores e tira-nódoas", "Amaciadores"] },
      especializadas("Sistemas de doseamento que otimizam os consumos e aromatização profissional para ambientes agradáveis, sobretudo nas receções e nas áreas comuns."),
    ],
    why: why("Soluções adaptadas à hotelaria, com aconselhamento personalizado e apoio pós-venda.", "Reposição rápida de produtos para acompanhar as operações diárias."),
  },
  {
    slug: "restauracao",
    name: "Restauração",
    short: "Restaurantes, cafés e take-away: da cozinha profissional à sala e às embalagens.",
    icon: "UtensilsCrossed",
    image: "/imagens/setores/restauracao.webp",
    title: "Da cozinha à sala, sem falhas.",
    intro:
      "Na restauração, a higiene é a base da segurança alimentar e da confiança dos clientes. As cozinhas profissionais exigem limpeza e desinfeção rigorosas, e a sala tem de estar sempre bem apresentada. Ajudamos a cumprir estas exigências com rotinas eficientes e custos controlados.",
    areas: [
      { title: "Higiene de cozinhas e áreas alimentares", text: "Segurança alimentar nas zonas de preparação: remoção de gorduras e resíduos e prevenção da contaminação cruzada.", items: ["Desengordurantes", "Detergentes para loiça", "Abrilhantadores", "Desinfetantes para superfícies alimentares", "Produtos para higiene das mãos", "Rolos industriais de papel", "Luvas descartáveis"] },
      { title: "Limpeza de salas e zonas de atendimento", text: "Salas, mesas e zonas de atendimento limpas e bem apresentadas, para o conforto dos clientes e a imagem do estabelecimento.", items: ["Detergentes para pavimentos", "Limpa-vidros e multiusos", "Desinfetantes de superfícies", "Materiais de limpeza", "Guardanapos de papel", "Toalhas de mesa", "Sacos do lixo"], image: "/imagens/setores/restauracao-1.webp" },
      { title: "Instalações sanitárias e consumíveis de higiene", text: "Casas de banho limpas, confortáveis e bem abastecidas, mesmo nas horas de maior movimento.", items: ["Detergentes sanitários e anticalcários", "Papel higiénico", "Toalhas de mãos", "Gel das mãos", "Dispensadores"], image: "/imagens/setores/restauracao-2.webp" },
      { title: "Embalagens e consumíveis alimentares", text: "Soluções práticas para preparar, conservar, acondicionar e transportar alimentos, e para servir refeições e bebidas.", items: ["Embalagens de alumínio", "Embalagens para take-away", "Película aderente", "Rolos de alumínio", "Copos de papel"], image: "/imagens/setores/restauracao-3.webp" },
      especializadas("Consumos de produtos de limpeza otimizados e controlo de odores, para um ambiente agradável para os clientes."),
    ],
    why: why("Aconselhamento para cozinhas profissionais, com apoio contínuo após a compra.", "Reposição rápida de detergentes, consumíveis e embalagens."),
  },
  {
    slug: "lavandaria",
    name: "Lavandaria",
    short: "Lavandarias profissionais: detergentes, tira-nódoas, amaciadores e doseamento automático.",
    icon: "WashingMachine",
    image: "/imagens/setores/lavandaria.webp",
    title: "Roupa limpa, lavagem após lavagem.",
    intro:
      "Numa lavandaria profissional, o que conta são resultados consistentes. Grandes volumes de roupa, tecidos diferentes e nódoas difíceis pedem os produtos certos e a dose certa, com consumos, custos e processos de lavagem otimizados.",
    areas: [
      { title: "Detergentes profissionais", text: "O detergente certo para cada tecido, nível de sujidade e condição de lavagem, para resultados consistentes em todas as lavagens.", items: ["Detergentes profissionais", "Detergentes alcalinos", "Detergentes enzimáticos", "Detergentes concentrados"] },
      { title: "Remoção de nódoas e tratamentos específicos", text: "Gorduras, manchas orgânicas e outras sujidades difíceis, com tratamentos adaptados a cada tipo de roupa.", items: ["Desengordurantes têxteis", "Tira-nódoas", "Branqueadores oxigenados", "Branqueadores clorados"] },
      { title: "Amaciamento e conservação dos tecidos", text: "Tecidos suaves, com bom aspeto e mais duradouros, mesmo com lavagens frequentes.", items: ["Amaciadores concentrados", "Amaciadores perfumados"] },
      { title: "Higiene e manutenção dos espaços", text: "Pavimentos, superfícies e zonas de trabalho limpos e organizados, para operações mais higiénicas e eficientes.", items: ["Detergentes para pavimentos", "Desinfetantes de superfícies", "Desengordurantes", "Materiais de limpeza", "Sacos do lixo", "Luvas descartáveis"], image: "/imagens/setores/lavandaria-3.webp" },
      especializadas("Na lavandaria profissional, os sistemas de doseamento dão mais precisão na utilização dos detergentes, controlo dos consumos e eficiência nos processos de lavagem.", ["Doseadores automáticos para lavandaria", "Instalação e manutenção gratuitas", "Detergentes ultraconcentrados", "Soluções para otimização dos consumos"]),
    ],
    why: [
      { title: "Acompanhamento especializado", text: "Apoio na escolha dos detergentes e das dosagens, com acompanhamento técnico pós-venda." },
      { title: "Apoio técnico incluído", text: "Instalação e manutenção dos sistemas de doseamento, sem custos adicionais." },
      { title: "Entregas rápidas", text: "Fornecimento rápido para assegurar a continuidade das lavagens." },
      { title: "Documentação técnica", text: "Fichas técnicas e de dados de segurança disponíveis para consulta." },
    ],
  },
  {
    slug: "industria",
    name: "Indústria geral",
    short: "Fábricas, oficinas e armazéns: desengorduramento, higiene dos colaboradores e balneários.",
    icon: "Factory",
    image: "/imagens/setores/industria.webp",
    title: "Higiene à escala da indústria.",
    intro:
      "Na indústria, a limpeza e a higiene são uma questão de segurança. Óleos, gorduras e sujidades difíceis acumulam-se em zonas de produção, armazéns e áreas de trabalho, que têm de se manter limpas sem parar a operação. Ajudamos a fazê-lo com eficiência e consumos controlados.",
    areas: [
      { title: "Limpeza e higienização de espaços industriais", text: "Pavimentos, armazéns e áreas de produção onde a circulação de trabalhadores e equipamentos exige rotinas de limpeza eficazes.", items: ["Detergentes para pavimentos", "Desinfetantes de superfícies", "Limpa-vidros e multiusos", "Materiais e equipamentos de limpeza", "Sacos do lixo"] },
      { title: "Desengorduramento e limpezas exigentes", text: "Remoção de óleos, gorduras e sujidades persistentes em superfícies e zonas de trabalho, respeitando as características de cada material.", items: ["Desengordurantes profissionais", "Detergentes alcalinos", "Detergentes concentrados", "Rolos industriais de papel", "Rolos TNT"], image: "/imagens/setores/industria-1.webp" },
      { title: "Higiene e proteção dos colaboradores", text: "Produtos de higiene das mãos e materiais de proteção adequados às diferentes tarefas dos trabalhadores.", items: ["Gel das mãos", "Luvas descartáveis", "Toalhas de mãos", "Dispensadores"] },
      { title: "Instalações sanitárias e balneários", text: "Instalações sanitárias e balneários higienizados, com atenção à utilização frequente e à reposição dos consumíveis.", items: ["Detergentes sanitários e anticalcários", "Papel higiénico", "Toalhas de mãos", "Produtos de higiene pessoal", "Dispensadores"], image: "/imagens/setores/industria-3.webp" },
      { ...especializadas("Soluções concentradas que controlam os consumos e reduzem o desperdício, e mais conforto nas áreas comuns."), image: "/imagens/setores/industria-4.webp" },
    ],
    why: why("Soluções adaptadas às necessidades industriais, com aconselhamento e apoio pós-venda.", "Abastecimento rápido de produtos e consumíveis industriais."),
  },
  {
    slug: "industria-alimentar",
    name: "Indústria alimentar",
    short: "Produção e transformação alimentar: higienização de acordo com os planos HACCP, com fichas técnicas e de segurança.",
    icon: "ChefHat",
    image: "/imagens/setores/alimentar.webp",
    title: "Segurança alimentar em cada etapa.",
    intro:
      "Na indústria alimentar, a higiene garante a segurança e a qualidade dos produtos. É preciso cumprir os requisitos de higiene e segurança alimentar, incluindo os princípios do sistema HACCP, prevenir a contaminação cruzada e seguir os planos de higienização. Fornecemos detergentes e desinfetantes adequados às áreas de produção alimentar, com fichas técnicas e de segurança, para processos de limpeza eficientes e consumos controlados.",
    areas: [
      { title: "Limpeza e desinfeção de áreas de produção", text: "Zonas de preparação e transformação alimentar devidamente higienizadas, com especial atenção à remoção de resíduos e à prevenção da contaminação cruzada.", items: ["Detergentes para pavimentos", "Desengordurantes profissionais", "Desinfetantes para superfícies alimentares", "Materiais de limpeza"], image: "/imagens/setores/alimentar-0.webp" },
      { title: "Higiene de equipamentos e utensílios", text: "Remoção de gorduras, resíduos alimentares e outras sujidades dos equipamentos, bancadas e utensílios usados na produção.", items: ["Detergentes alcalinos", "Desengordurantes", "Detergentes para lavagem de utensílios", "Detergentes para lavagem automática", "Abrilhantadores"], image: "/imagens/setores/alimentar-1.webp" },
      { title: "Higiene e proteção dos colaboradores", text: "Higiene das mãos e materiais de proteção adequados, para reduzir o risco de contaminação durante a manipulação de alimentos.", items: ["Produtos para higiene das mãos", "Luvas descartáveis", "Toalhas de mãos", "Dispensadores"], image: "/imagens/setores/alimentar-2.webp" },
      { title: "Consumíveis e gestão de resíduos", text: "Recolha adequada dos resíduos e consumíveis sempre disponíveis para as tarefas diárias de limpeza e higienização.", items: ["Sacos do lixo", "Rolos industriais de papel", "Rolos TNT de limpeza", "Panos e materiais de limpeza"] },
      especializadas("Produtos concentrados e sistemas de doseamento que otimizam os consumos e tornam as rotinas de limpeza mais eficientes.", ["Sistemas de doseamento", "Instalação e manutenção gratuitas", "Detergentes ultraconcentrados", "Desinfetantes concentrados"]),
    ],
    why: why("Aconselhamento em higiene alimentar, com acompanhamento próximo e apoio pós-venda.", "Reposição rápida de produtos essenciais à higienização.", "Fichas técnicas e de segurança para apoiar os planos de higienização e HACCP."),
  },
  {
    slug: "saude",
    name: "Saúde",
    short: "Clínicas, consultórios e unidades de saúde: desinfeção, proteção e consumíveis para cada área.",
    icon: "Stethoscope",
    image: "/imagens/setores/saude.webp",
    title: "Higiene onde não pode falhar.",
    intro:
      "Em clínicas, consultórios e outras unidades de saúde, a higiene protege utentes e profissionais. Prevenir infeções e a contaminação cruzada exige cumprir os protocolos de limpeza e desinfeção e ter os consumíveis e os materiais de proteção adequados a cada área.",
    areas: [
      { title: "Limpeza e desinfeção de espaços", text: "Consultórios, salas de tratamento, salas de espera e áreas comuns higienizados, com especial atenção às superfícies de contacto frequente e à limpeza entre atendimentos.", items: ["Detergentes para pavimentos", "Desinfetantes de superfícies", "Limpa-vidros e multiusos", "Rolos de marquesa", "Materiais e equipamentos de limpeza", "Sacos do lixo"], image: "/imagens/setores/saude-0.webp" },
      { title: "Higiene e proteção dos profissionais", text: "Higiene das mãos e materiais de proteção adequados a cada tarefa, para a segurança dos profissionais e dos utentes.", items: ["Gel das mãos", "Soluções hidroalcoólicas", "Luvas descartáveis", "Vestuário descartável", "Dispensadores"] },
      { title: "Instalações sanitárias e consumíveis de higiene", text: "Instalações sanitárias higienizadas e reposição regular dos consumíveis usados por utentes, visitantes e profissionais.", items: ["Detergentes sanitários e anticalcários", "Papel higiénico", "Toalhas de mãos", "Gel das mãos", "Dispensadores"], image: "/imagens/setores/saude-2.webp" },
      { title: "Lavandaria e tratamento de têxteis", text: "Toalhas, fardas e outros têxteis das unidades de saúde lavados e conservados de acordo com os procedimentos de higiene aplicáveis.", items: ["Detergentes para roupa", "Detergentes enzimáticos", "Branqueadores e tira-nódoas", "Amaciadores"] },
      { ...especializadas("Sistemas de doseamento que otimizam os consumos e controlo de odores nas áreas comuns, quando adequado ao espaço."), image: "/imagens/setores/saude-4.webp" },
    ],
    why: why("Aconselhamento em higiene e proteção, com apoio pós-venda adaptado a cada unidade.", "Reposição rápida de produtos e consumíveis essenciais."),
  },
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug);
