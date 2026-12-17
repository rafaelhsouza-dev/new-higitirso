/**
 * Indexação nos motores de busca: desligada por defeito (versão de aprovação na Vercel).
 * Definir ALLOW_INDEXING=true apenas quando o site estiver no domínio final.
 */
export const allowIndexing = process.env.ALLOW_INDEXING === "true";

export const site = {
  name: "Higitirso",
  legalName: "Harmonia Inovadora – Unipessoal, Lda",
  nif: "517865572",
  // Domínio final em NEXT_PUBLIC_SITE_URL; na Vercel, sem essa variável, usa o domínio de produção do projeto
  // (assim os links de partilha e as imagens OG funcionam na versão de aprovação).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://higitirso.com"),
  tagline: "Especialistas em higiene profissional",
  description:
    "Soluções de higiene e limpeza profissional para empresas e instituições: papel, química, descartáveis, EPI, material de limpeza, máquinas, aromatização e dispensadores. De Santo Tirso para todo o país.",
  phone: { display: "+351 252 132 324", href: "tel:+351252132324", note: "Chamada para a rede fixa nacional" },
  mobile: { display: "+351 913 072 445", href: "tel:+351913072445", note: "Chamada para a rede móvel nacional" },
  whatsapp: "https://wa.me/351913072445",
  email: "geral@higitirso.com",
  address: {
    street: "Rua do Areal, n.º 380",
    postalCode: "4780-247",
    city: "Santo Tirso",
    region: "Porto",
    country: "PT",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua%20do%20Areal%2C%20n.%C2%BA%20380%2C%204780-247%20Santo%20Tirso%2C%20Portugal",
  },
  social: {
    instagram: "https://www.instagram.com/higitirso",
    facebook: "https://www.facebook.com/people/Higitirso-Solu%C3%A7%C3%B5es-de-Higiene/61575283199574/",
  },
  complaintsBook: "https://www.livroreclamacoes.pt/",
} as const;

export const stats = [
  { value: 1000, prefix: "+", suffix: "", label: "clientes em Portugal" },
  { value: 800, prefix: "+", suffix: "", label: "referências em catálogo" },
  { value: 500, prefix: "+", suffix: "", label: "entregas por mês" },
  { value: 2000, prefix: "", suffix: " m²", label: "de armazenagem entre Porto e Lisboa" },
  { value: 18, prefix: "", suffix: "", label: "distritos servidos no Continente" },
] as const;

export const nav = [
  { label: "Soluções", href: "/solucoes", menu: "solucoes" },
  { label: "Setores", href: "/setores", menu: "setores" },
  { label: "Serviços", href: "/servicos" },
  { label: "Marcas", href: "/marcas" },
  { label: "Empresa", href: "/empresa" },
  { label: "Blog", href: "/blog" },
] as const;
