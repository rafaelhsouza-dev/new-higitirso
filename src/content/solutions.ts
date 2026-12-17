export type Product = { src: string; alt: string };

export type Solution = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  intro: string;
  groups: { title: string; text: string; items: string[] }[];
  benefits: { title: string; text: string }[];
  brands: string[];
  products: Product[];
};

export const solutions: Solution[] = [
  {
    slug: "papel",
    name: "Papel profissional",
    short: "Toalhas de mão, papel higiénico, rolos industriais, guardanapos e rolos de marquesa.",
    icon: "ScrollText",
    image: "/imagens/banco/papel.webp",
    imageAlt: "Rolos de papel profissional empilhados",
    eyebrow: "Papel profissional",
    title: "Papel que nunca falta.",
    intro:
      "O papel é o consumível que mais se nota quando falta. Fornecemos papel profissional de marcas como a Amoos e a Renova, em formatos pensados para cada dispensador e cada ritmo de consumo, da casa de banho de um escritório à cozinha de um hotel.",
    groups: [
      { title: "Toalhas de mão", text: "Em zig-zag, em rolo autocorte ou em espiral. Folhas resistentes que secam bem à primeira, para se gastar menos papel em cada utilização.", items: ["Zig-zag", "Rolo autocorte", "Espiral"] },
      { title: "Papel higiénico", text: "Do rolo doméstico ao jumbo industrial e ao folha a folha, com a gramagem e o número de folhas certos para o movimento de cada casa de banho.", items: ["Rolo doméstico", "Jumbo industrial", "Folha a folha"] },
      { title: "Rolos industriais e de cozinha", text: "Rolos de grande metragem para limpar superfícies, mãos e equipamentos em cozinhas, oficinas e indústria.", items: ["Rolos de 2 folhas até 350 metros", "Rolos airlaid", "Rolos de cozinha"] },
      { title: "Mesa e restauração", text: "Guardanapos, toalhas de mesa de papel e lenços faciais para a sala, o balcão e o take-away.", items: ["Guardanapos de 1 e 2 folhas", "Toalhas de mesa", "Lenços faciais"] },
      { title: "Saúde e estética", text: "Rolos de marquesa em pasta pura para clínicas, consultórios, ginásios e institutos de beleza.", items: ["Rolos de marquesa", "Várias larguras e gramagens"] },
    ],
    benefits: [
      { title: "O formato certo para o seu dispensador", text: "Confirmamos que o papel serve nos dispensadores que já tem, ou propomos um conjunto novo." },
      { title: "Menos consumo, menos custo", text: "Ajudamos a escolher a dobra e o tipo de folha que reduzem o desperdício em cada espaço." },
      { title: "Reposição sem falhas", text: "Acompanhamos o seu consumo e as reposições, para nunca ficar sem papel." },
    ],
    brands: ["amoos", "renova", "pampilar"],
    products: [
      { src: "/imagens/produtos/amoos-zigzag.webp", alt: "Toalhas de mão zig-zag Amoos" },
      { src: "/imagens/produtos/amoos-essential.webp", alt: "Papel higiénico Amoos Essential" },
      { src: "/imagens/produtos/renova-love.webp", alt: "Papel higiénico Renova" },
      { src: "/imagens/produtos/rolo-azul-2.webp", alt: "Rolos industriais azuis Amoos" },
      { src: "/imagens/produtos/rolo-autocorte.webp", alt: "Rolos de mão Amoos" },
      { src: "/imagens/produtos/pampilar-guardanapos.webp", alt: "Guardanapos Pampilar" },
      { src: "/imagens/produtos/renova-guardanapos.webp", alt: "Guardanapos Renova" },
      { src: "/imagens/produtos/marquesa.webp", alt: "Rolos de marquesa" },
    ],
  },
  {
    slug: "quimica-profissional",
    name: "Química profissional",
    short: "Detergentes para cozinha, superfícies, lavandaria e higiene das mãos, da DINPQ e de outras marcas de referência.",
    icon: "FlaskConical",
    image: "/imagens/banco/quimica.webp",
    imageAlt: "Borrifadores e produtos de limpeza profissional",
    eyebrow: "Química profissional",
    title: "A química certa, na dose certa.",
    intro:
      "Limpar bem é usar o produto certo, na dose certa. Reunimos detergentes profissionais para cozinha, limpeza geral, lavandaria e higiene pessoal, da DINPQ e de outras marcas de referência, em formatos de 5 a 20 litros que rendem mais e custam menos por utilização.",
    groups: [
      { title: "Cozinha e loiça", text: "Detergentes para lavagem manual e automática de loiça, abrilhantadores e secantes, e desengordurantes para fornos, placas e exaustores. Instalamos doseadores automáticos nas máquinas de loiça.", items: ["Lavagem manual e automática", "Abrilhantadores e secantes", "Desengordurantes", "Doseadores automáticos"] },
      { title: "Superfícies e pavimentos", text: "Multiusos, limpa-vidros, detergentes para pavimentos e detergentes clorados para casas de banho e zonas que pedem desinfeção.", items: ["Multiusos e limpa-vidros", "Pavimentos, incluindo os delicados", "Clorados e desinfetantes"] },
      { title: "Lavandaria", text: "Detergentes líquidos para lavagem automática, amaciadores concentrados, branqueadores e tira-nódoas para a roupa de hotelaria, restauração e saúde. Instalamos doseadores automáticos nas máquinas de lavar roupa.", items: ["Detergentes líquidos", "Amaciadores concentrados", "Branqueadores e tira-nódoas", "Doseadores automáticos"] },
      { title: "Higiene das mãos", text: "Sabonetes líquidos e géis hidroalcoólicos para casas de banho, cozinhas e zonas de entrada.", items: ["Sabonete líquido", "Gel hidroalcoólico", "Cremes e champôs"] },
    ],
    benefits: [
      { title: "Doseadores instalados", text: "Instalamos doseadores automáticos para lavandaria e loiça, e damos apoio técnico depois da instalação." },
      { title: "Fichas técnicas e de segurança", text: "Disponibilizamos a documentação técnica e as fichas de dados de segurança dos produtos que fornecemos." },
      { title: "Doses certas, menos desperdício", text: "Explicamos como usar e dosear cada produto, para limpar bem e gastar só o necessário." },
    ],
    brands: ["dinpq", "higpro", "pla"],
    products: [
      { src: "/imagens/produtos/dingrass-plus.webp", alt: "DINPQ Dingrass Plus" },
      { src: "/imagens/produtos/igel-fresh-plus.webp", alt: "DINPQ Igel Fresh Plus" },
      { src: "/imagens/produtos/selecta-lemon.webp", alt: "DINPQ Selecta Lemon" },
      { src: "/imagens/produtos/briter-st.webp", alt: "DINPQ Briter ST" },
      { src: "/imagens/produtos/flow.webp", alt: "DINPQ Flow" },
      { src: "/imagens/produtos/activia-star-plus.webp", alt: "DINPQ Activia Star Plus" },
      { src: "/imagens/produtos/oceano-plus.webp", alt: "DINPQ Oceano Plus TR" },
      { src: "/imagens/produtos/sabane-max.webp", alt: "DINPQ Sabane Max" },
    ],
  },
  {
    slug: "descartaveis",
    name: "Descartáveis",
    short: "Sacos, embalagens de take-away, alumínio, película, copos e consumíveis de WC.",
    icon: "Package",
    image: "/imagens/banco/descartaveis.webp",
    imageAlt: "Embalagens de take-away, copos e talheres descartáveis",
    eyebrow: "Descartáveis",
    title: "Descartáveis para o dia a dia.",
    intro:
      "Os descartáveis são o que sai pela porta todos os dias. Fornecemos sacos, embalagens, alumínio, película e copos em quantidades profissionais, e ainda consumíveis de WC e de geriatria, para restaurantes, cozinhas coletivas, lares e serviços que não podem parar por falta de stock.",
    groups: [
      { title: "Sacos", text: "Sacos do lixo de várias capacidades, sacos de cozinha e sacos de take-away, resistentes e com fecho fácil.", items: ["Sacos do lixo", "Sacos de cozinha", "Sacos de take-away"] },
      { title: "Embalagens de take-away", text: "Embalagens com tampa para refeições quentes e frias, prontas para entregas e para a venda ao balcão.", items: ["Embalagens com tampa acoplada", "Comida quente e fria"] },
      { title: "Alumínio e película", text: "Formas de alumínio com tampa, rolo de alumínio e película aderente para preparar, guardar e transportar.", items: ["Formas com tampa", "Rolo de alumínio", "Película aderente"] },
      { title: "Copos e balcão", text: "Copos de papel, palhinhas e rolos de papel térmico para o balcão e a caixa.", items: ["Copos de papel", "Palhinhas", "Rolos de papel térmico"] },
    ],
    benefits: [
      { title: "Stock para o dia a dia", text: "Quantidades profissionais e entregas regulares, para nunca faltarem embalagens a meio do serviço." },
      { title: "Tudo na mesma encomenda", text: "Junte os descartáveis ao papel, à química e aos EPI, numa só entrega e numa só fatura." },
      { title: "Os formatos certos", text: "Ajudamos a escolher capacidades e tamanhos para cada tipo de refeição e de serviço." },
    ],
    brands: ["garcia-de-pou", "darnel"],
    products: [
      { src: "/imagens/produtos/caixa-take-away.webp", alt: "Embalagem de take-away" },
      { src: "/imagens/produtos/pote-tampa.webp", alt: "Terrina com tampa" },
      { src: "/imagens/produtos/aluminio-tabuleiro.webp", alt: "Forma de alumínio" },
      { src: "/imagens/produtos/aluminio-rolo.webp", alt: "Rolo de alumínio" },
      { src: "/imagens/produtos/copos.webp", alt: "Copos de papel" },
      { src: "/imagens/produtos/palhinhas.webp", alt: "Palhinhas de papel" },
      { src: "/imagens/produtos/sacos-pretos.webp", alt: "Sacos do lixo resistentes" },
      { src: "/imagens/produtos/sacos-azuis.webp", alt: "Sacos do lixo azuis" },
    ],
  },
  {
    slug: "protecao-individual",
    name: "Proteção individual",
    short: "Luvas de nitrilo, de vinil e multiusos, aventais, toucas e cobre-sapatos descartáveis.",
    icon: "ShieldCheck",
    image: "/imagens/banco/protecao.webp",
    imageAlt: "Mão com luva de nitrilo azul",
    eyebrow: "Proteção individual",
    title: "Proteção para quem trabalha.",
    intro:
      "Quem limpa, cozinha ou cuida de pessoas precisa de se proteger, e de proteger quem está à volta. Fornecemos luvas descartáveis e reutilizáveis e vestuário descartável para cozinhas, clínicas, lares, equipas de limpeza e indústria.",
    groups: [
      { title: "Luvas descartáveis", text: "Luvas de nitrilo e de vinil em caixas de 50 e 100 unidades, das finas para tarefas rápidas às texturizadas e mais grossas para trabalho exigente.", items: ["Nitrilo", "Vinil", "Texturizadas e extra grossas"] },
      { title: "Luvas reutilizáveis", text: "Luvas multiusos reutilizáveis, vendidas ao par, para limpezas mais pesadas.", items: ["Nitrilo multiusos", "Multiusos amarelas"] },
      { title: "Vestuário descartável", text: "Aventais, babetes, toucas e cobre-sapatos para cozinhas, zonas limpas, cuidados e visitas.", items: ["Aventais e babetes", "Toucas", "Cobre-sapatos"] },
    ],
    benefits: [
      { title: "O material certo para a tarefa", text: "Ajudamos a escolher entre nitrilo e vinil conforme a tarefa, o contacto com alimentos e a pele de quem as usa." },
      { title: "Caixas sempre à mão", text: "Reposição regular, para não faltarem luvas em nenhum turno." },
      { title: "Com o resto da higiene", text: "EPI na mesma encomenda que a química e o papel, para simplificar as compras." },
    ],
    brands: ["sis"],
    products: [
      { src: "/imagens/produtos/luvas-azuis.webp", alt: "Luvas de nitrilo" },
      { src: "/imagens/produtos/luvas-vinil.webp", alt: "Luvas de vinil" },
      { src: "/imagens/produtos/luvas-laranja.webp", alt: "Luvas de nitrilo texturizadas" },
      { src: "/imagens/produtos/luvas-amarelas.webp", alt: "Luvas multiusos" },
      { src: "/imagens/produtos/luvas-verdes.webp", alt: "Luvas de nitrilo reutilizáveis" },
      { src: "/imagens/produtos/avental.webp", alt: "Aventais descartáveis" },
      { src: "/imagens/produtos/toucas.webp", alt: "Toucas descartáveis" },
      { src: "/imagens/produtos/cobre-sapatos.webp", alt: "Cobre-sapatos" },
    ],
  },
  {
    slug: "material-de-limpeza",
    name: "Material de limpeza",
    short: "Mopas, esfregonas, vassouras, baldes, carros, contentores, panos e esfregões.",
    icon: "Brush",
    image: "/imagens/banco/limpeza.webp",
    imageAlt: "Esfregona e balde de limpeza",
    eyebrow: "Material de limpeza",
    title: "Do balde à mopa.",
    intro:
      "Uma equipa de limpeza rende tanto quanto o material que usa. Fornecemos o material do dia a dia, de marcas como a IPC, escolhido para durar e para tornar o trabalho mais rápido e menos cansativo.",
    groups: [
      { title: "Pavimentos", text: "Mopas, esfregonas, vassouras, rodos e cabos para limpar todos os tipos de pavimento, a húmido ou a seco.", items: ["Mopas e esfregonas", "Vassouras e rodos", "Cabos e suportes"] },
      { title: "Baldes e carros", text: "Baldes com espremedor e carros de balde duplo, que separam a água limpa da suja e poupam esforço à equipa.", items: ["Baldes com espremedor", "Carros de balde duplo"] },
      { title: "Contentores e reciclagem", text: "Contentores com pedal e tampa, baldes do lixo e conjuntos para separar resíduos.", items: ["Contentores com pedal", "Baldes do lixo", "Reciclagem"] },
      { title: "Superfícies e vidros", text: "Panos, esfregões, garrafas borrifadoras e material para vidros, com cabos extensíveis.", items: ["Panos e esfregões", "Borrifadores", "Limpeza de vidros"] },
    ],
    benefits: [
      { title: "Material que dura", text: "Escolhemos material profissional, pensado para uso intensivo e lavagens frequentes." },
      { title: "Trabalho mais rápido", text: "Carros e sistemas que poupam passos e esforço às equipas." },
      { title: "Conjuntos por zona", text: "Ajudamos a montar o conjunto certo para cada zona: cozinha, casas de banho, quartos ou escritórios." },
    ],
    brands: ["ipc"],
    products: [
      { src: "/imagens/produtos/carro-balde.webp", alt: "Carro de limpeza com baldes" },
      { src: "/imagens/produtos/mopa-plana.webp", alt: "Mopa plana IPC" },
      { src: "/imagens/produtos/mopa.webp", alt: "Esfregona de microfibra" },
      { src: "/imagens/produtos/balde-azul.webp", alt: "Balde com espremedor" },
      { src: "/imagens/produtos/contentores-reciclagem.webp", alt: "Contentores de reciclagem" },
      { src: "/imagens/produtos/balde-pedal.webp", alt: "Balde do lixo com pedal" },
      { src: "/imagens/produtos/panos-microfibra.webp", alt: "Panos de microfibra" },
      { src: "/imagens/produtos/rodo-vidros.webp", alt: "Limpa-vidros" },
    ],
  },
  {
    slug: "equipamentos",
    name: "Máquinas e equipamentos",
    short: "Aspiradores profissionais, lavadoras de pavimento e carros de limpeza.",
    icon: "Gauge",
    image: "/imagens/banco/maquinas.webp",
    imageAlt: "Máquina lavadora de pavimento profissional",
    eyebrow: "Máquinas e equipamentos",
    title: "Mais área, menos tempo.",
    intro:
      "Em grandes áreas, a máquina certa faz a diferença entre uma limpeza que se arrasta e uma limpeza que fica feita. Trabalhamos com equipamentos IPC: aspiradores para pó e para líquidos, lavadoras de pavimento compactas e carros de limpeza completos.",
    groups: [
      { title: "Aspiradores", text: "Aspiradores profissionais para pó e para líquidos e sólidos, robustos e fáceis de levar de um lado para o outro.", items: ["Aspiradores de pó", "Aspiradores de líquidos e sólidos"] },
      { title: "Lavadoras de pavimento", text: "Lavadoras automáticas compactas, que lavam e secam o pavimento numa só passagem.", items: ["Lavadoras automáticas", "Discos e acessórios"] },
      { title: "Carros de limpeza", text: "Carros de serviço com baldes, cestos e suporte para saco, para a equipa ter tudo num só sítio.", items: ["Carros de serviço", "Linha ecológica Black is Green"] },
    ],
    benefits: [
      { title: "A máquina certa para a área", text: "Ajudamos a escolher pelo tipo de pavimento, pela área a limpar e pela frequência de limpeza." },
      { title: "Consumíveis e acessórios", text: "Discos, sacos e acessórios para as máquinas que fornecemos." },
      { title: "Uma marca de referência", text: "Trabalhamos com a IPC, fabricante italiano de equipamentos de limpeza profissional." },
    ],
    brands: ["ipc"],
    products: [
      { src: "/imagens/produtos/aspirador-agua.webp", alt: "Aspirador IPC de água e pó" },
      { src: "/imagens/produtos/aspirador-ipc.webp", alt: "Aspirador IPC" },
      { src: "/imagens/produtos/lavadora.webp", alt: "Lavadora IPC i-mop" },
      { src: "/imagens/produtos/carro-grande.webp", alt: "Carro de limpeza IPC" },
      { src: "/imagens/produtos/carro-duo.webp", alt: "Carro de limpeza IPC de balde duplo" },
    ],
  },
  {
    slug: "aromatizacao",
    name: "Aromatização",
    short: "Difusores automáticos, ambientadores concentrados e soluções para casas de banho e urinóis.",
    icon: "Wind",
    image: "/imagens/banco/aromatizacao.webp",
    imageAlt: "Difusores de aroma num espaço decorado",
    eyebrow: "Aromatização",
    title: "Espaços que cheiram a limpo.",
    intro:
      "O cheiro é a primeira coisa que se nota ao entrar num espaço. Fornecemos difusores automáticos com recargas, ambientadores concentrados e produtos que tratam os odores das casas de banho, para receções, hotéis, restaurantes, lojas e escritórios.",
    groups: [
      { title: "Difusores automáticos", text: "Dispensadores de ambientador profissionais e difusores de parede que perfumam o espaço sozinhos, com recargas em vários aromas.", items: ["Dispensadores automáticos", "Difusores de parede", "Recargas de 250 ml"] },
      { title: "Ambientadores concentrados", text: "Perfumes ambientais concentrados, de frutos vermelhos e de laranja, e um anti-tabaco, em embalagens de 1 e 5 litros.", items: ["Frutos vermelhos e laranja", "Anti-tabaco", "1 e 5 litros"] },
      { title: "Casas de banho e urinóis", text: "Ambientadores para WC, gel neutralizador e eliminador de odores, e pastilhas e tapetes para urinóis.", items: ["Ambientador para WC", "Neutralizadores de odores", "Pastilhas e tapetes para urinóis"] },
    ],
    benefits: [
      { title: "Aroma o dia inteiro", text: "Os difusores automáticos perfumam o espaço sozinhos, sem ninguém ter de se lembrar." },
      { title: "Tratar, não só disfarçar", text: "Neutralizadores e eliminadores de odores para as zonas mais difíceis, como casas de banho e urinóis." },
      { title: "Recargas que encaixam", text: "As recargas vêm do mesmo fornecedor que os difusores, por isso encaixam sempre e chegam na mesma encomenda." },
    ],
    brands: ["oxy-gen", "dinpq"],
    products: [
      { src: "/imagens/produtos/oxygen-branco.webp", alt: "Difusor Oxy-gen branco" },
      { src: "/imagens/produtos/oxygen-preto.webp", alt: "Difusor Oxy-gen preto" },
      { src: "/imagens/produtos/difusor.webp", alt: "Difusor automático" },
      { src: "/imagens/produtos/nectar-magic.webp", alt: "DINPQ Nectar Magic" },
      { src: "/imagens/produtos/exotika.webp", alt: "DINPQ Exotika Splash" },
      { src: "/imagens/produtos/sinkal-wc.webp", alt: "DINPQ Sinkal WC Block" },
      { src: "/imagens/produtos/redes-urinol.webp", alt: "Tapetes para urinóis" },
    ],
  },
  {
    slug: "dispensadores",
    name: "Dispensadores",
    short: "Dispensadores de toalhas, de papel higiénico e de sabonete.",
    icon: "Droplets",
    image: "/imagens/banco/dispensadores.webp",
    imageAlt: "Dispensadores de parede numa casa de banho",
    eyebrow: "Dispensadores",
    title: "Casas de banho sempre abastecidas.",
    intro:
      "Um bom dispensador poupa papel e sabonete, protege o consumível e dá outra imagem à casa de banho. Fornecemos dispensadores compatíveis com o papel e os sabonetes que vendemos, prontos a instalar.",
    groups: [
      { title: "Toalhas de mão", text: "Dispensadores para toalhas zig-zag e para rolos de limpeza de mãos, em branco ou em preto.", items: ["Zig-zag", "Rolo de mãos", "Branco ou preto"] },
      { title: "Papel higiénico", text: "Porta-rolos jumbo e dispensadores autocorte para casas de banho com muito movimento.", items: ["Jumbo", "Autocorte"] },
      { title: "Sabonete", text: "Saboneteiras de parede com depósito de 1 litro, de líquido ou de espuma, para casas de banho e cozinhas.", items: ["Líquido", "Espuma", "Depósito de 1 litro"] },
    ],
    benefits: [
      { title: "Feitos para os consumíveis", text: "Os dispensadores e o papel ou o sabonete vêm do mesmo fornecedor, por isso encaixam sempre." },
      { title: "Menos desperdício", text: "Dispensadores fechados que controlam o consumo e protegem o papel da humidade e da sujidade." },
      { title: "Imagem uniforme", text: "Conjuntos a condizer, em branco ou em preto, para todas as casas de banho do edifício." },
    ],
    brands: [],
    products: [
      { src: "/imagens/produtos/disp-zigzag-branco.webp", alt: "Dispensador de toalhas branco" },
      { src: "/imagens/produtos/disp-zigzag-preto.webp", alt: "Dispensador de toalhas preto" },
      { src: "/imagens/produtos/disp-rolo-preto.webp", alt: "Dispensador de rolo de mãos" },
      { src: "/imagens/produtos/disp-jumbo-branco.webp", alt: "Dispensador de rolo jumbo branco" },
      { src: "/imagens/produtos/disp-jumbo-preto.webp", alt: "Dispensador de rolo jumbo preto" },
      { src: "/imagens/produtos/disp-sabonete-branco.webp", alt: "Saboneteira branca" },
      { src: "/imagens/produtos/disp-sabonete-preto.webp", alt: "Saboneteira preta" },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
