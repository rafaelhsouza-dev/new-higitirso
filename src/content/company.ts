export const services = [
  {
    id: "doseamento",
    icon: "Gauge",
    title: "Sistemas de doseamento",
    lead: "Instalação e manutenção gratuitas.",
    text: "Instalamos doseadores automáticos para lavandaria e para máquinas de lavar loiça, e damos apoio técnico depois da instalação. Cada lavagem leva a dose certa: menos desperdício e o mesmo resultado todos os dias.",
    items: ["Doseadores para lavandaria", "Doseadores para máquinas de loiça", "Instalação e manutenção sem custos adicionais"],
    image: "/imagens/setores/lavandaria-4.webp",
    imageAlt: "Sistema de doseamento automático instalado numa lavandaria",
  },
  {
    id: "apoio-tecnico",
    icon: "Wrench",
    title: "Apoio técnico e aconselhamento",
    lead: "Especialistas, não armazenistas.",
    text: "Dizemos-lhe que produto usar em cada superfície e em cada tarefa, como o dosear e que formato compensa mais para o seu consumo. Instalamos e mantemos doseadores e dispensadores, e acompanhamos depois da compra.",
    items: ["Escolha de produtos por tarefa e superfície", "Instalação de dispensadores", "Acompanhamento pós-venda"],
    image: "/imagens/banco/reuniao.webp",
    imageAlt: "Equipa em reunião de aconselhamento",
  },
  {
    id: "entregas",
    icon: "Truck",
    title: "Entrega e reposição",
    lead: "Para nunca faltar nada.",
    text: "Com armazenagem entre o Porto e Lisboa, entregamos em todo o Portugal Continental e acompanhamos as reposições de cada cliente, para que os consumíveis nunca faltem a meio do serviço.",
    items: ["Entregas em todo o Continente", "Acompanhamento das reposições", "Uma encomenda, uma fatura"],
    image: "/imagens/banco/entregas.webp",
    imageAlt: "Frota de carrinhas de entrega",
  },
  {
    id: "documentacao",
    icon: "FileText",
    title: "Documentação técnica",
    lead: "Tudo o que a auditoria pede.",
    text: "Disponibilizamos as fichas técnicas e as fichas de dados de segurança dos produtos que fornecemos, para apoiar os planos de higienização, incluindo os planos HACCP.",
    items: ["Fichas técnicas", "Fichas de dados de segurança", "Apoio aos planos HACCP"],
    image: "/imagens/setores/alimentar-2.webp",
    imageAlt: "Zona de higienização numa unidade alimentar",
  },
] as const;

export const timeline = [
  { year: "2023", title: "O arranque", text: "Começámos com um pequeno armazém em Santo Tirso e uma forte aposta na proximidade com os clientes." },
  { year: "2024", title: "Distribuidor oficial DINPQ", text: "Tornámo-nos o único distribuidor oficial da DINPQ em Portugal." },
  { year: "2025", title: "Nasce a HIGPRO", text: "Lançámos a HIGPRO, a nossa marca própria de química profissional." },
  { year: "2026", title: "Porto e Lisboa", text: "Abrimos armazém em Lisboa: 2000 m² de armazenagem entre o Porto e Lisboa." },
  { year: "Hoje", title: "+1000 clientes", text: "Mais de 1000 clientes em Portugal, de instituições sociais à indústria." },
] as const;

export const mission = [
  { icon: "Target", title: "Missão", text: "Garantir que cada cliente tem tudo o que precisa para uma higiene eficaz, sem falhas no abastecimento nem desperdício de recursos." },
  { icon: "Eye", title: "Visão", text: "Ser o fornecedor de higiene profissional de referência em Portugal, do Norte ao Sul." },
  { icon: "Handshake", title: "Compromisso", text: "Garantir os produtos certos, cumprir os prazos de entrega e assegurar um acompanhamento de confiança, antes e depois de cada compra." },
] as const;

export const values = [
  { icon: "Lightbulb", title: "Conhecimento", text: "Sabemos que produto usar em cada superfície e como o dosear." },
  { icon: "Zap", title: "Rapidez", text: "Entregas em 24 a 48 horas úteis em Portugal Continental." },
  { icon: "Users", title: "Proximidade", text: "Construímos relações de confiança através de um acompanhamento próximo, personalizado e contínuo." },
  { icon: "Leaf", title: "Responsabilidade", text: "Menos desperdício e produtos usados na dose certa." },
] as const;

export const pillars = [
  { icon: "Award", title: "Só higiene profissional", text: "É o nosso trabalho de todos os dias, não uma secção do catálogo. Por isso conhecemos os produtos e os problemas de cada tipo de espaço." },
  { icon: "BadgeCheck", title: "Marcas de referência", text: "Marcas reconhecidas no papel, na química, na aromatização e nas máquinas de limpeza." },
  { icon: "Boxes", title: "Um só fornecedor", text: "Papel, química, descartáveis, EPI, máquinas e ambientadores na mesma encomenda e na mesma fatura." },
  { icon: "Truck", title: "Entrega e reposição", text: "Acompanhamos as reposições de cada cliente, para nunca faltar nada." },
] as const;

export const faqs = [
  { q: "Com que tipo de clientes trabalham?", a: "Com empresas e instituições: instituições sociais, educação, hotelaria, restauração, lavandarias, indústria geral, indústria alimentar e saúde." },
  { q: "Ajudam a escolher os produtos?", a: "Sim. Dizemos-lhe que produto usar em cada superfície e em cada tarefa, como o dosear e que formato compensa mais para o seu consumo." },
  { q: "Fazem condições para grandes quantidades?", a: "Sim. Para compras regulares ou em volume, de palete completa ou parcial, preparamos uma proposta à medida." },
  { q: "Em quanto tempo recebo a encomenda?", a: "Em Portugal Continental entregamos em 24 a 48 horas úteis. Para as ilhas ou para fora de Portugal, fale connosco." },
  { q: "Os doseadores têm custo?", a: "Não. A instalação e a manutenção dos sistemas de doseamento e dos dispensadores não têm custos adicionais." },
  { q: "Têm marca própria?", a: "Sim, a HIGPRO: detergentes profissionais para cozinha, superfícies, lavandaria e higiene das mãos." },
  { q: "Como faço uma encomenda?", a: "Peça uma proposta pelo formulário, por email, por telefone ou por WhatsApp. Respondemos com a proposta e tratamos da entrega." },
] as const;

export const higpro = {
  families: [
    { title: "Cozinha e loiça", text: "Detergentes para a lavagem manual de loiça e utensílios, e secante e abrilhantador para máquinas de lavar loiça.", image: "/imagens/higpro/loica.webp" },
    { title: "Desengordurantes", text: "Para gorduras difíceis em fogões, fornos, grelhadores e exaustores, e um desengordurante multiusos pronto a usar.", image: "/imagens/higpro/desengordurante.webp" },
    { title: "Lava tudo", text: "Multiusos perfumados para pavimentos, paredes, bancadas, cerâmicas e plásticos, em vários aromas.", image: "/imagens/higpro/multiusos.webp" },
    { title: "Lavandaria", text: "Amaciadores para a roupa, em vários aromas.", image: "/imagens/solucoes/quimica-lavandaria.webp" },
    { title: "Higiene das mãos", text: "Gama Soft Skin para a higiene das mãos, em vários aromas.", image: "/imagens/solucoes/quimica-maos.webp" },
  ],
} as const;
