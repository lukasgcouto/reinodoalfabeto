// Single source of truth for the offer shown on the sales page.
export const OFFER = {
  productName: "Alfabetização Sem Segredo",
  brand: "Reino do Alfabeto",
  activityCount: 1000,
  priceCents: 3990,
  originalPriceCents: 12700,
  guaranteeDays: 7,
  minutesPerDay: 15,
  levelCount: 5,
  bonuses: [
    {
      title: "Plano de Ação para Pais Sem Tempo",
      description: "Como conduzir os 15 minutos diários sem brigas e o que fazer quando a criança errar.",
      originalPriceCents: 2900,
      priceCents: 0,
      image: "/bonus-plano-de-acao.webp",
      imageAlt: "Capa do material Plano de Ação para Pais Sem Tempo",
      imageWidth: 440,
      imageHeight: 619,
    },
    {
      title: "Alfabeto de Parede",
      description: "Material complementar para reforçar os sons e sílabas no dia a dia da casa.",
      originalPriceCents: 3700,
      priceCents: 0,
      image: "/bonus-alfabeto-parede.webp",
      imageAlt: "Capa do material Alfabeto de Parede",
      imageWidth: 1069,
      imageHeight: 1471,
    },
  ],
  ageRange: "4 a 8 anos",
  checkoutUrl: "https://payfast.greenn.com.br/207658/offer/yJG4U8?ch_id=146101&b_id_1=210626&b_offer_1=750Agq&b_id_2=212722&b_offer_2=bgVUmN&ob=HT9pNB3Fnjfd",
} as const;

export function formatBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })
    .format(cents / 100)
    .replace(/\u00a0/g, " ");
}

/** Acrescenta os UTMs da visita sem apagar os parâmetros do checkout. */
export function withUtmParams(checkoutUrl: string, currentSearch: string): string {
  const url = new URL(checkoutUrl);
  new URLSearchParams(currentSearch).forEach((value, key) => {
    if (key.toLowerCase().startsWith("utm_")) {
      url.searchParams.set(key, value);
    }
  });
  return url.toString();
}

/** Price per activity in cents, rounded to 1 decimal. */
export function centsPerActivity(priceCents = OFFER.priceCents, count = OFFER.activityCount) {
  return Math.round((priceCents / count) * 10) / 10;
}

export function discountPercent(price = OFFER.priceCents, original = OFFER.originalPriceCents) {
  return Math.floor((1 - price / original) * 100);
}
