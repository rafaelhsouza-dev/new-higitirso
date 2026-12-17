export type Brand = {
  slug: string;
  name: string;
  logo: string;
  line: string;
  badge?: string;
  points?: { title: string; text: string }[];
  solutions: string[];
  featured?: boolean;
  href?: string;
};

export const brands: Brand[] = [
  {
    slug: "dinpq",
    name: "DINPQ",
    logo: "/imagens/marcas/dinpq-logo.webp",
    badge: "Único distribuidor oficial em Portugal",
    line: "Produtos de limpeza e higiene profissional, fabricados em Valência, Espanha.",
    points: [
      { title: "Experiência e qualidade", text: "Marca da Racrisa, empresa espanhola com mais de 25 anos de experiência em higiene profissional, reconhecida pela qualidade, eficácia e fiabilidade." },
      { title: "Produção especializada", text: "Unidade de produção em Valência, com soluções adaptadas às necessidades de diferentes setores profissionais." },
      { title: "Presença internacional", text: "Presente em vários países europeus, como Portugal, França, Reino Unido, Itália, Noruega e Polónia." },
    ],
    solutions: ["quimica-profissional", "aromatizacao"],
    featured: true,
  },
  {
    slug: "amoos",
    name: "Amoos",
    logo: "/imagens/marcas/amoos.webp",
    line: "Papel profissional da The Navigator Company.",
    points: [
      { title: "Origem e experiência", text: "Marca da The Navigator Company, um dos principais grupos portugueses do setor do papel, com presença internacional." },
      { title: "Qualidade e segurança", text: "Elevados padrões de qualidade, com certificações como IFS e BRC." },
      { title: "Sustentabilidade", text: "Matérias-primas de florestas geridas de forma responsável, com certificações FSC e PEFC." },
      { title: "Certificações ambientais", text: "Ecolabel e ISO 14001, que refletem o compromisso com a proteção ambiental e a gestão sustentável." },
      { title: "Reconhecimento europeu", text: "Prémio Europeu de Promoção Empresarial, atribuído pela Comissão Europeia, pelo contributo para a sustentabilidade e a eficiência dos recursos." },
    ],
    solutions: ["papel"],
  },
  {
    slug: "ipc",
    name: "IPC",
    logo: "/imagens/marcas/ipc.webp",
    line: "Máquinas e equipamentos de limpeza profissional, de origem italiana.",
    points: [
      { title: "Experiência e liderança", text: "Marca italiana com mais de 50 anos de experiência, reconhecida como o maior fabricante italiano e o terceiro maior fabricante europeu de equipamentos de limpeza profissional." },
      { title: "Qualidade certificada", text: "Elevados padrões de qualidade e segurança, com certificações como ISO 9001, ISO 14001 e ISO 45001, nos respetivos âmbitos." },
      { title: "Presença internacional", text: "Presente em mais de 120 países, com uma equipa de mais de 1.000 especialistas em limpeza profissional." },
      { title: "Inovação e tecnologia", text: "Investimento contínuo em investigação e desenvolvimento de equipamentos que melhoram a eficiência, a produtividade e o desempenho da limpeza." },
      { title: "Sustentabilidade", text: "Desenvolvimento de tecnologias que promovem a poupança de água e energia, a utilização de materiais reciclados e a redução do impacto ambiental." },
    ],
    solutions: ["equipamentos", "material-de-limpeza"],
  },
  {
    slug: "oxy-gen",
    name: "Oxy-gen",
    logo: "/imagens/marcas/oxy-gen.webp",
    line: "Aromatização profissional e controlo de odores, com tecnologia própria.",
    points: [
      { title: "Experiência e especialização", text: "Marca da Fragrance Delivery Technologies (FDT), fundada em 2007, especializada em aromatização profissional e controlo de odores." },
      { title: "Presença internacional", text: "Sediada no Dubai, está presente em mais de 72 países." },
      { title: "Tecnologia inovadora", text: "Tecnologia própria e patenteada, que diferencia a marca no setor da aromatização profissional." },
      { title: "Sustentabilidade", text: "Desenvolvimento de alternativas mais sustentáveis aos sistemas convencionais." },
    ],
    solutions: ["aromatizacao"],
  },
  {
    slug: "sis",
    name: "SIS",
    logo: "/imagens/marcas/sis.webp",
    line: "Equipamentos e materiais descartáveis de proteção.",
    points: [
      { title: "Origem e experiência", text: "Empresa espanhola especializada em equipamentos e materiais descartáveis de proteção, com especial enfoque na segurança e nas exigências dos setores profissionais." },
      { title: "Presença internacional", text: "Presente em diferentes mercados europeus, incluindo Espanha, Portugal e França." },
      { title: "Qualidade e segurança", text: "Produtos em conformidade com normas europeias de qualidade e segurança, incluindo EN ISO 374 e EN ISO 455, nas gamas aplicáveis." },
    ],
    solutions: ["protecao-individual"],
  },
  { slug: "higpro", name: "HIGPRO", logo: "/imagens/marcas/higpro.webp", line: "A nossa marca própria de química profissional, em embalagens de 5 litros.", solutions: ["quimica-profissional"], href: "/higpro" },
  { slug: "renova", name: "Renova", logo: "/imagens/marcas/renova.svg", line: "Papel de higiene, de cozinha e de mesa.", solutions: ["papel"] },
  { slug: "pampilar", name: "Pampilar", logo: "/imagens/marcas/pampilar.webp", line: "Guardanapos e toalhas de mesa de papel.", solutions: ["papel"] },
  { slug: "pla", name: "PLA", logo: "/imagens/marcas/pla.webp", line: "Detergentes e produtos de limpeza.", solutions: ["quimica-profissional"] },
  { slug: "garcia-de-pou", name: "García de Pou", logo: "/imagens/marcas/garcia-de-pou.webp", line: "Descartáveis e embalagens para hotelaria e restauração.", solutions: ["descartaveis"] },
  { slug: "darnel", name: "Darnel Film", logo: "/imagens/marcas/darnel-film.webp", line: "Embalagens descartáveis e película para alimentos.", solutions: ["descartaveis"] },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
