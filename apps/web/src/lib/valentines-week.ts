import type { Product } from "@hr-ecom/shared";
import { isChocolateGift } from "@/lib/seasonal-gifts";
import { valentinesWeek } from "@/lib/site";

export type ValentineDayId = (typeof valentinesWeek)[number]["id"];

export type ValentineDayPage = {
  id: Exclude<ValentineDayId, "valentines-day">;
  label: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
};

const DAY_COPY: Record<Exclude<ValentineDayId, "valentines-day">, Omit<ValentineDayPage, "id" | "path">> = {
  "rose-day": {
    label: "Rose Day",
    title: "Rose Day Gifts to USA | Flower Delivery",
    description:
      "Send Rose Day flowers to the USA. Shop fresh flower arrangements with domestic delivery from UsaRakhi.",
    h1: "Rose Day Gifts to USA",
    intro: "Rose Day gifts on this page are the flower arrangements in the catalog.",
  },
  "propose-day": {
    label: "Propose Day",
    title: "Propose Day Gifts to USA | Flowers and Hampers",
    description:
      "Send Propose Day gifts to the USA. Shop flower arrangements and gourmet hampers with domestic delivery.",
    h1: "Propose Day Gifts to USA",
    intro: "Propose Day pairs flower arrangements with gourmet hampers that are ready to ship inside the United States.",
  },
  "chocolate-day": {
    label: "Chocolate Day",
    title: "Chocolate Day Gifts to USA | Cakes and Chocolates",
    description:
      "Send Chocolate Day gifts to the USA. Shop cakes and chocolate boxes with domestic delivery from UsaRakhi.",
    h1: "Chocolate Day Gifts to USA",
    intro: "Chocolate Day lists cakes and chocolate boxes. Each product page shows what is packed inside.",
  },
  "teddy-day": {
    label: "Teddy Day",
    title: "Teddy Day Gifts to USA | Gift Hampers",
    description:
      "Send a Teddy Day gift to the USA. The shop does not carry a plush teddy, so this page lists gourmet hampers you can send instead.",
    h1: "Teddy Day Gifts to USA",
    intro:
      "There is no plush teddy in the catalog. These gourmet hampers are the gifts available to send for Teddy Day.",
  },
  "promise-day": {
    label: "Promise Day",
    title: "Promise Day Gifts to USA | Gourmet Hampers",
    description:
      "Send Promise Day gifts to the USA. Shop gourmet hampers with domestic delivery from UsaRakhi.",
    h1: "Promise Day Gifts to USA",
    intro: "Promise Day lists gourmet hampers that can be sent to a United States address.",
  },
  "hug-day": {
    label: "Hug Day",
    title: "Hug Day Gifts to USA | Flowers and Hampers",
    description:
      "Send Hug Day gifts to the USA. Shop flowers and gourmet hampers with domestic delivery from UsaRakhi.",
    h1: "Hug Day Gifts to USA",
    intro: "Hug Day lists flower arrangements and gourmet hampers from the current catalog.",
  },
  "kiss-day": {
    label: "Kiss Day",
    title: "Kiss Day Gifts to USA | Cakes and Chocolates",
    description:
      "Send Kiss Day gifts to the USA. Shop cakes and chocolate boxes with domestic delivery from UsaRakhi.",
    h1: "Kiss Day Gifts to USA",
    intro: "Kiss Day lists cakes and chocolate boxes that are in the catalog now.",
  },
};

export function valentineDayPages(): ValentineDayPage[] {
  return valentinesWeek.flatMap((day) => {
    if (day.id === "valentines-day") return [];
    const copy = DAY_COPY[day.id];
    return [{ id: day.id, path: `/valentines-day/${day.id}`, ...copy }];
  });
}

export function getValentineDayPage(id: string): ValentineDayPage | undefined {
  if (!(id in DAY_COPY)) return undefined;
  const day = id as Exclude<ValentineDayId, "valentines-day">;
  return { id: day, path: `/valentines-day/${day}`, ...DAY_COPY[day] };
}

function unique(products: Product[]): Product[] {
  const bySlug = new Map<string, Product>();
  for (const product of products) bySlug.set(product.slug, product);
  return [...bySlug.values()];
}

/** Map existing flowers, hampers, cakes, and chocolate boxes onto each Valentine's week day. */
export function productsForValentineDay(
  id: Exclude<ValentineDayId, "valentines-day">,
  occasion: Product[],
  chocolates: Product[]
): Product[] {
  const flowers = occasion.filter((product) => product.categorySlug === "orange-county-flowers");
  const hampers = occasion.filter((product) => product.categorySlug === "orange-county-hampers");
  const cakes = occasion.filter((product) => product.categorySlug === "orange-county-cakes");
  const chocolateBoxes = chocolates.filter((product) => isChocolateGift(product) || product.categorySlug === "chocolate-combos");
  switch (id) {
    case "rose-day":
      return flowers;
    case "propose-day":
      return unique([...flowers, ...hampers]);
    case "chocolate-day":
      return unique([...cakes, ...chocolateBoxes]);
    case "teddy-day":
      return hampers;
    case "promise-day":
      return hampers;
    case "hug-day":
      return unique([...flowers, ...hampers]);
    case "kiss-day":
      return unique([...cakes, ...chocolateBoxes]);
  }
}
