import receitaFrangoAbobora from "@/assets/receita-frango-abobora.jpg";
import receitaCarneCenoura from "@/assets/receita-carne-cenoura.jpg";
import receitaPetiscoAveia from "@/assets/receita-petisco-aveia.jpg";
import receitaPeixeBatata from "@/assets/receita-peixe-batata.jpg";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  examples: string;
}

export interface SampleRecipeCard {
  id: string;
  code: string;
  category: string;
  title: string;
  prepTime: string;
  image: string;
  imageAlt: string;
  ingredients: string[];
  steps: string[];
  portionNote: string;
}

export interface RoutineBenefit {
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COMMERCIAL_CONFIG = {
  priceConfigured: false,
  checkoutUrl: "#oferta",
  /** Manter oculto até a política real de reembolso/garantia ser confirmada. */
  showGuaranteeSection: false,
  supportEmailPlaceholder: "[E-mail de atendimento a configurar]",
  termsPlaceholder: "[Termos de uso e privacidade a vincular antes da publicação]",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "O que inclui", href: "#conteudo" },
  { label: "Amostras", href: "#amostras" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Oferta", href: "#oferta" },
  { label: "Dúvidas", href: "#duvidas" },
];

export const TRUST_BENEFITS = [
  "Fichas fáceis de consultar",
  "Receitas organizadas por categoria",
  "Acesso digital",
] as const;

export const HERO_CONTENT = {
  badge: "GUIA DIGITAL • 150+ RECEITAS",
  title: "Chef Canino",
  highlight: "150+ Receitas Caseiras para Cães",
  description:
    "Tenha mais de 150 receitas e ideias caseiras reunidas em fichas visuais. Consulte ingredientes e modo de preparo com facilidade, sem precisar procurar em vários lugares.",
  bullets: [
    "Mais de 150 receitas organizadas por categoria",
    "Ingredientes e modo de preparo em fichas visuais",
    "Consulte no celular, tablet ou computador",
  ],
  cta: "QUERO CONHECER O CHEF CANINO",
  samplesCta: "Ver fichas de exemplo",
  disclaimer: "Material informativo. Não substitui consulta nem orientação de médico-veterinário.",
  imageAlt: "Tutora preparando comida caseira para seu cão em uma cozinha iluminada",
} as const;

export const CONTENT_CATEGORIES: CategoryItem[] = [
  {
    id: "proteinas",
    title: "Proteínas cozidas",
    description:
      "Ideias com proteínas cozidas e sem temperos, apresentadas em fichas para consulta rápida.",
    examples: "Ex.: peito de frango desfiado, patinho moído cozido, tilápia sem espinhas.",
  },
  {
    id: "acompanhamentos",
    title: "Acompanhamentos leves",
    description:
      "Sugestões de legumes, raízes e grãos bem cozidos para variar as combinações do material.",
    examples: "Ex.: abóbora cabotiá, cenoura, batata-doce, abobrinha e arroz bem cozido.",
  },
  {
    id: "petiscos",
    title: "Petiscos assados",
    description:
      "Opções de biscoitos caseiros assados, com poucos ingredientes e instruções diretas.",
    examples: "Ex.: biscoitos de aveia com banana, abóbora cozida e preparos simples de assadeira.",
  },
  {
    id: "combinacoes",
    title: "Combinações simples",
    description:
      "Combinações de proteína e acompanhamento reunidas em uma ficha, para facilitar a consulta.",
    examples: "Ex.: combinados de frango com abóbora, carne com cenoura ou peixe com batata-doce.",
  },
];

export const SAMPLE_RECIPES: SampleRecipeCard[] = [
  {
    id: "frango-abobora",
    code: "Ficha 014",
    category: "Combinações simples",
    title: "Tigela Suave de Frango com Abóbora",
    prepTime: "Preparo ilustrativo: ~25 min",
    image: receitaFrangoAbobora,
    imageAlt:
      "Tigela de cerâmica creme com peito de frango cozido desfiado sem tempero, cubos de abóbora cozida e arroz branco bem cozido",
    ingredients: [
      "Peito de frango cozido e desfiado (sem osso e sem tempero)",
      "Abóbora cabotiá cozida no vapor em cubinhos macios",
      "Arroz branco bem cozido apenas em água",
      "Água filtrada ou caldo caseiro do próprio cozimento sem sal",
    ],
    steps: [
      "Cozinhe o peito de frango apenas em água até ficar bem macio e desfie em pedaços pequenos.",
      "Cozinhe a abóbora e o arroz separadamente, sem sal, óleo ou temperos.",
      "Misture na tigela, espere amornar completamente antes de servir.",
    ],
    portionNote: "Porção: ajustar com orientação veterinária",
  },
  {
    id: "carne-cenoura",
    code: "Ficha 042",
    category: "Proteínas cozidas",
    title: "Combinado de Carne Magra e Cenoura",
    prepTime: "Preparo ilustrativo: ~20 min",
    image: receitaCarneCenoura,
    imageAlt:
      "Tigela de cerâmica rústica com carne magra moída cozida sem tempero, cenoura cozida em cubos e abobrinha picada",
    ingredients: [
      "Carne bovina magra moída (ex.: patinho) cozida sem tempero",
      "Cenoura cozida até ficar bem macia, em cubinhos",
      "Abobrinha cozida no vapor e picada",
    ],
    steps: [
      "Cozinhe a carne moída em fogo baixo com um fio de água até ficar totalmente cozida, sem sal ou temperos.",
      "Escorra eventual excesso de gordura e junte a cenoura e a abobrinha já cozidas.",
      "Deixe atingir temperatura ambiente antes de oferecer.",
    ],
    portionNote: "Porção: ajustar com orientação veterinária",
  },
  {
    id: "petisco-aveia",
    code: "Ficha 108",
    category: "Petiscos assados",
    title: "Biscoito Assado de Aveia, Banana e Abóbora",
    prepTime: "Preparo ilustrativo: ~30 min",
    image: receitaPetiscoAveia,
    imageAlt:
      "Biscoitos caseiros dourados de aveia, banana e abóbora assados sobre papel manteiga em tábua de madeira",
    ingredients: [
      "Aveia em flocos finos (sem açúcar ou aromas)",
      "Banana madura bem amassada",
      "Purê simples de abóbora cozida apenas em água",
    ],
    steps: [
      "Misture a banana e a abóbora amassadas com a aveia até formar uma massa firme e moldável.",
      "Modele pequenos biscoitos sobre papel manteiga e asse em forno preaquecido a 180 °C até dourar levemente.",
      "Espere esfriar totalmente antes de guardar ou oferecer.",
    ],
    portionNote: "Porção: ajustar com orientação veterinária",
  },
  {
    id: "peixe-batata-doce",
    code: "Ficha 079",
    category: "Acompanhamentos leves",
    title: "Refeição Leve de Tilápia e Batata-Doce",
    prepTime: "Preparo ilustrativo: ~25 min",
    image: receitaPeixeBatata,
    imageAlt:
      "Tigela de cerâmica clara com filé de tilápia cozido sem espinhas, purê de batata-doce e vagem cozida picada",
    ingredients: [
      "Filé de tilápia cozido sem espinhas e sem tempero",
      "Batata-doce cozida e amassada apenas com água do cozimento",
      "Vagem cozida bem macia e picada em pedaços pequenos",
    ],
    steps: [
      "Cozinhe o filé de peixe apenas em água ou no vapor e revise cuidadosamente para confirmar ausência de espinhas.",
      "Amasse a batata-doce cozida e combine com a vagem macia picada.",
      "Sirva somente após esfriar para temperatura morna ou ambiente.",
    ],
    portionNote: "Porção: ajustar com orientação veterinária",
  },
];

export const ROUTINE_BENEFITS: RoutineBenefit[] = [
  {
    title: "Fichas rápidas de ler",
    description:
      "Cada receita reúne ingredientes e modo de preparo em um layout limpo, sem textos longos que atrapalham na hora de cozinhar.",
  },
  {
    title: "Consulta fácil no dia a dia",
    description:
      "Abra no celular, tablet ou computador enquanto está na cozinha, ou imprima as suas fichas preferidas para deixar à mão.",
  },
  {
    title: "Mais variedade na rotina",
    description:
      "Opções pensadas com ingredientes simples de encontrar para levar carinho e diversidade ao momento do preparo, respeitando o plano do seu veterinário.",
  },
  {
    title: "Planejamento mais tranquilo",
    description:
      "Com as categorias separadas por tipo de preparo, fica mais simples escolher o que cozinhar e organizar sua lista de compras.",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Confirmação da compra",
    description:
      "Escolha o Plano Básico ou Completo e finalize seu pedido pelo checkout da Cakto.",
  },
  {
    step: "02",
    title: "Acesso digital ao material",
    description:
      "Após a confirmação do pagamento, siga as instruções de acesso ao material digital.",
  },
  {
    step: "03",
    title: "Consulta e preparo em casa",
    description:
      "Escolha uma ficha, confira os ingredientes e consulte o preparo. Antes de oferecer ao cão, valide a adequação com o médico-veterinário.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "formato",
    question: "Em qual formato recebo o Chef Canino?",
    answer:
      "É um material 100% digital, organizado em fichas visuais. Você pode consultar no celular, tablet ou computador e imprimir as fichas que preferir.",
  },
  {
    id: "consulta",
    question: "Como funciona a consulta das fichas no dia a dia?",
    answer:
      "As fichas ficam separadas em quatro categorias: proteínas cozidas, acompanhamentos leves, petiscos assados e combinações simples. Assim, você encontra o tipo de preparo com mais facilidade.",
  },
  {
    id: "para-quem",
    question: "Para quem este material foi pensado?",
    answer:
      "Para tutores que querem ideias organizadas, práticas e fáceis de consultar para preparar receitas caseiras simples em casa com mais variedade e carinho, sempre respeitando as orientações do médico-veterinário do cão.",
  },
  {
    id: "substitui-dieta",
    question: "O guia substitui a ração ou uma dieta prescrita pelo veterinário?",
    answer:
      "Não. O Chef Canino é um material informativo e de inspiração prática. Ele não substitui ração comercial completa, dietas terapêuticas nem a formulação individual feita por um médico-veterinário ou nutricionista veterinário.",
  },
  {
    id: "seguranca-alimentar",
    question: "Todo cão pode consumir qualquer receita do material?",
    answer:
      "Não. Cada cão tem necessidades próprias de acordo com idade, porte, nível de atividade, condição clínica, sensibilidades e alergias. Antes de introduzir qualquer receita ou ingrediente novo — e para definir quantidades e frequência — consulte o médico-veterinário.",
  },
  {
    id: "ingredientes-proibidos",
    question: "As receitas utilizam temperos ou ingredientes arriscados para cães?",
    answer:
      "Não. Os preparos priorizam ingredientes simples e sem temperos. Ainda assim, mantenha sempre o cuidado em casa de evitar itens tóxicos ou inadequados para cães, como cebola, alho, uvas, passas, chocolate, xilitol, macadâmia, ossos cozidos e excesso de sal.",
  },
];
