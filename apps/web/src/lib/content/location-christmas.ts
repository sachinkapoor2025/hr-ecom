/** Christmas copy for /send-gifts-to-* pages. Variants keep each place from sharing the same paragraph. */

export const CHRISTMAS_CATEGORY_LINKS = [
  { label: "Christmas flowers to USA", href: "/flower-to-usa", text: "Bouquets packed in the USA and shipped as domestic parcels." },
  { label: "Christmas cakes to USA", href: "/cakes-to-usa", text: "Cheesecakes and celebration cakes. The delivery method is chosen at checkout." },
  { label: "Hampers to USA", href: "/hampers-to-usa", text: "Gourmet boxes and chocolate hampers for a household to share." },
  { label: "Christmas gifts to USA", href: "/christmas-gifts-to-usa", text: "The full Christmas collection of flowers, cakes, and holiday hampers." },
] as const;

function variantIndex(slug: string, modulo: number, salt = 0): number {
  let hash = salt;
  for (let i = 0; i < slug.length; i++) hash = (hash * 33 + slug.charCodeAt(i)) >>> 0;
  return modulo === 0 ? 0 : hash % modulo;
}

function pick(slug: string, salt: number, options: readonly string[]): string {
  return options[variantIndex(slug, options.length, salt)] ?? options[0];
}

export function christmasKeywords(place: string): string[] {
  const name = place.toLowerCase();
  return [
    `send christmas gifts to ${name}`,
    `christmas gifts from india ${name}`,
    `christmas flowers to usa ${name}`,
    `christmas cakes to usa ${name}`,
    `christmas hampers to usa ${name}`,
  ];
}

export function christmasMeta(place: string, local: string): { title: string; description: string } {
  return {
    title: `Send Christmas Gifts to ${place} | UsaRakhi`,
    description: `Send Christmas gifts to ${place} from India or anywhere. ${local} Christmas flowers, cakes, and hampers are packed in the USA and delivered in about 5 business days.`,
  };
}

export function christmasIntro(slug: string, place: string, local: string): string[] {
  const first = pick(slug, 1, [
    `Send Christmas gifts to ${place} from India or anywhere else. UsaRakhi packs the order in the United States and ships it as a domestic parcel, so nobody at the door has to clear customs.`,
    `Christmas gifts from India can still arrive in ${place} as a US parcel. Choose the gift, enter the street address, and we pack it in the United States.`,
    `A Christmas delivery to ${place} starts online and finishes inside the United States. Flowers, cakes, and hampers on this page are the gifts currently available to order.`,
    `${place} is on the UsaRakhi delivery list for Christmas. The gift is packed in the USA, paid for in USD or INR, and sent to the address you enter at checkout.`,
  ]);
  const second = pick(slug, 2, [
    `${local} Christmas flowers are bouquets, Christmas cakes use the delivery method you choose at checkout, and Christmas hampers travel in about 5 business days.`,
    `For a ${place} household, Christmas flowers suit a table, Christmas cakes suit a celebration, and Christmas hampers give everyone something to open together.`,
    `Order Christmas flowers to USA, Christmas cakes to USA, or Christmas hampers to USA for ${place}. Each gift keeps its own shipping charge, and the cart shows the total before you pay.`,
    `${local} The Christmas collection is the one to open first. Flowers and hampers ship in about 5 business days. Cakes follow the method selected at checkout.`,
  ]);
  return [first, second];
}

export function christmasDelivery(slug: string, place: string, warehouse: boolean): { heading: string; paragraphs: string[] } {
  const heading = pick(slug, 3, [
    `Christmas gift delivery to ${place}`,
    `How Christmas gifts reach ${place}`,
    `Sending Christmas gifts to ${place}`,
  ]);
  const timing = warehouse
    ? `Orders for ${place} are packed by our United States team. Flowers and hampers are in transit for about 5 business days after the order leaves us. A cake uses the delivery method you select at checkout.`
    : `UsaRakhi ships to homes and apartments in ${place}. Flowers and hampers take about 5 business days after dispatch. Cake delivery is the method you pick at checkout, and weekends are not processing days.`;
  const address = pick(slug, 4, [
    `Enter the full ${place} street address, apartment or unit number, and a phone number. A missing unit number is the usual reason a Christmas parcel takes longer.`,
    `Pay in USD or INR. If you are ordering Christmas gifts from India, the recipient still receives a domestic USA parcel at the ${place} address on the order.`,
    `Christmas Day 2026 is Friday, December 25. Order several business days ahead, because carriers are busy in the weeks before Christmas.`,
  ]);
  return { heading, paragraphs: [timing, address] };
}

/** Named Christmas gifts, matching the Christmas gifts page, written for one place. */
export function christmasCatalog(place: string): { heading: string; paragraphs: string[] } {
  return {
    heading: `Christmas flowers and holiday hampers for ${place}`,
    paragraphs: [
      `A Christmas arrangement brings colour to a ${place} table. The festive flowers currently listed include Christmas Cottage Charm, Crimson Christmas, and Peppermint Striped Stargazer Lilies. Open an arrangement before you add it to the cart. The product page lists the flowers and whether a vase is included.`,
      `A hamper arrives packed and ready for a ${place} household to share. The festive hampers currently listed include Merry Strawberry Chocolate Box, The Holiday Dessert Tower, The Holiday Sweet Collection, The Christmas Cozy Treats Basket, and Christmas Treat Delight - 15 Pieces. Check the product page if anyone has a food allergy.`,
      `If you also want a dessert, add a cake to the same cart. Each gift keeps its own shipping charge. Flower arrangements are charged $5 each when that flower rate applies. Cakes use next-business-day, second-business-day, or Saturday delivery, and the price of each method is shown with the calendar.`,
      `You can order from India or from any other country. Enter the ${place} street address, city, state, and ZIP, then pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. The gift is packed in the United States, so there is no international customs shipment for the recipient. Christmas Day 2026 is Friday, December 25. Order well ahead, because a winter storm or a holiday closure can move an arrival past the usual estimate.`,
    ],
  };
}

export function christmasFaqs(slug: string, place: string): { q: string; a: string }[] {
  const fromIndia = pick(slug, 5, [
    `Yes. Place the order on UsaRakhi and enter a ${place} address. The gift is packed in the United States and shipped inside the country.`,
    `Yes. Christmas gifts from India to ${place} are fulfilled in the USA, so the recipient does not receive an international parcel.`,
  ]);
  return [
    {
      q: `Can I send Christmas gifts to ${place} from India?`,
      a: fromIndia,
    },
    {
      q: `How long does Christmas delivery to ${place} take?`,
      a: `Christmas flowers and Christmas hampers are in transit for about 5 business days after the order leaves our team. Christmas cakes use the delivery method you choose at checkout. We do not guarantee a specific calendar date.`,
    },
    {
      q: `What Christmas gifts can I send to ${place}?`,
      a: `Christmas flower arrangements such as Christmas Cottage Charm, Crimson Christmas, and Peppermint Striped Stargazer Lilies, plus holiday hampers such as Merry Strawberry Chocolate Box, The Holiday Dessert Tower, The Holiday Sweet Collection, The Christmas Cozy Treats Basket, and Christmas Treat Delight - 15 Pieces. Cakes can be added for a festive meal. The catalog changes, so check this page for what is currently listed.`,
    },
    {
      q: `When should I order Christmas gifts for ${place}?`,
      a: `Christmas Day 2026 is Friday, December 25. Order several business days before the date that matters. A winter delay or a missing apartment number can move the arrival.`,
    },
    {
      q: `Will someone in ${place} pay customs or import duty?`,
      a: `No. Christmas gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient.`,
    },
    {
      q: `How much does it cost to ship Christmas gifts to ${place}?`,
      a: `Flower arrangements are charged $5 each when that flower rate applies. Hampers show their own shipping amount, and some include free shipping. Cake delivery is charged separately at checkout. The cart shows every charge before you pay.`,
    },
  ] as const;
}
