import type { Product } from "@hr-ecom/shared";
import { valentinesWeek } from "@/lib/site";

export type ValentineDayId = (typeof valentinesWeek)[number]["id"];

export type ValentineDayPage = {
  id: ValentineDayId;
  label: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  dateLabel: string;
  intro: readonly string[];
  stories: readonly { heading: string; paragraphs: readonly string[] }[];
  faqs: readonly { q: string; a: string }[];
};

const DAY_COPY: Record<ValentineDayId, Omit<ValentineDayPage, "id" | "path">> = {
  "rose-day": {
    label: "Rose Day",
    title: "Rose Day Gifts to USA | Flowers, Cakes, and Hampers",
    description:
      "Send Rose Day gifts to the USA. Shop flowers, cakes, and gourmet hampers with domestic delivery from UsaRakhi.",
    h1: "Rose Day Gifts to USA",
    dateLabel: "Saturday, February 7",
    intro: [
      "Rose Day opens Valentine's week. It is the day to send flowers to a partner, spouse, or someone you want to surprise at a United States address.",
      "This page lists every flower arrangement, cake, and gourmet hamper in the current catalog. Flowers are listed first, then cakes, then hampers.",
    ],
    stories: [
      {
        heading: "What to send on Rose Day",
        paragraphs: [
          "A flower arrangement is the usual Rose Day gift. A cake or a gourmet hamper works when you want something they can share after the flowers arrive.",
          "Each product page shows the photo, price, and what is packed inside. Shipping is charged from within the United States.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I send Rose Day flowers to the USA from India?",
        a: "Yes. Order on this page, pay in INR with Razorpay or in USD, and enter a United States address. The gift ships from within the United States.",
      },
      {
        q: "Which gifts are on the Rose Day page?",
        a: "All flowers, cakes, and gourmet hampers. On this page the flowers come first.",
      },
    ],
  },
  "propose-day": {
    label: "Propose Day",
    title: "Propose Day Gifts to USA | Hampers, Flowers, and Cakes",
    description:
      "Send Propose Day gifts to the USA. Shop gourmet hampers, flowers, and cakes with domestic delivery from UsaRakhi.",
    h1: "Propose Day Gifts to USA",
    dateLabel: "Sunday, February 8",
    intro: [
      "Propose Day is for a clear, personal gesture: a gift that says you are serious, whether you are asking someone to be yours or celebrating the person you already chose.",
      "The same flowers, cakes, and hampers are here as on the other Valentine's week pages. On Propose Day the gourmet hampers are listed first, then flowers, then cakes.",
    ],
    stories: [
      {
        heading: "A gift that can carry the question",
        paragraphs: [
          "A hamper gives them something to open together. Flowers mark the moment, and a cake turns the evening into a small celebration.",
          "Place a separate order for each United States address if you are sending to more than one person.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should I send for Propose Day?",
        a: "A gourmet hamper is listed first on this page. Flowers and cakes are on the same page if you want a second gift.",
      },
      {
        q: "Do you promise the gift arrives on February 8?",
        a: "No. Standard delivery is 5 business days. Order with time to spare. We do not guarantee a specific arrival date.",
      },
    ],
  },
  "chocolate-day": {
    label: "Chocolate Day",
    title: "Chocolate Day Gifts to USA | Cakes, Hampers, and Flowers",
    description:
      "Send Chocolate Day gifts to the USA. Shop cakes, gourmet hampers, and flowers with domestic delivery from UsaRakhi.",
    h1: "Chocolate Day Gifts to USA",
    dateLabel: "Monday, February 9",
    intro: [
      "Chocolate Day is the sweet day of Valentine's week. A cake is the most direct match, and several hampers include chocolate truffles alongside savory treats.",
      "Cakes are listed first on this page, followed by hampers and then flowers. It is the full catalog, in a different order from Rose Day and Propose Day.",
    ],
    stories: [
      {
        heading: "Cakes and chocolate-friendly hampers",
        paragraphs: [
          "Open a cake to see the size and allergens. Open a hamper to see whether chocolate is part of the assortment.",
          "You can order from India or anywhere else. The gift ships from within the United States to a US address.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are the Chocolate Day gifts only chocolate?",
        a: "No. This page shows every cake, hamper, and flower. Cakes are first because they fit Chocolate Day most closely.",
      },
      {
        q: "Can I pay from India?",
        a: "Yes. Checkout accepts INR through Razorpay, including UPI, or USD through Stripe.",
      },
    ],
  },
  "teddy-day": {
    label: "Teddy Day",
    title: "Teddy Day Gifts to USA | Flowers, Hampers, and Cakes",
    description:
      "Send Teddy Day gifts to the USA. Shop flowers, gourmet hampers, and cakes with domestic delivery from UsaRakhi.",
    h1: "Teddy Day Gifts to USA",
    dateLabel: "Tuesday, February 10",
    intro: [
      "Teddy Day is the soft, playful day of Valentine's week, usually marked with a plush. This shop does not carry a plush teddy, so the gifts you can send are flowers, hampers, and cakes.",
      "On this page flowers come first, then hampers, then cakes. The starting product is not the same one that leads the Rose Day list.",
    ],
    stories: [
      {
        heading: "What to send instead of a teddy",
        paragraphs: [
          "A flower arrangement still feels personal. A hamper or a cake is something they can enjoy the day it arrives, which suits a playful occasion.",
          "Read the product details before you buy so the gift matches what they like.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you sell a teddy for Teddy Day?",
        a: "No. The catalog has flowers, gourmet hampers, and cakes. All three are listed on this page.",
      },
      {
        q: "Is the Teddy Day list different from the other days?",
        a: "It is the same set of products in a different sequence. Flowers lead, starting further into the flower list than on Rose Day.",
      },
    ],
  },
  "promise-day": {
    label: "Promise Day",
    title: "Promise Day Gifts to USA | Cakes, Flowers, and Hampers",
    description:
      "Send Promise Day gifts to the USA. Shop cakes, flowers, and gourmet hampers with domestic delivery from UsaRakhi.",
    h1: "Promise Day Gifts to USA",
    dateLabel: "Wednesday, February 11",
    intro: [
      "Promise Day is for a commitment you want someone in the United States to feel, even if you cannot say it in person. A gift gives that promise a physical form.",
      "Cakes are listed first here, then flowers, then hampers. The cake that leads this page is not the first cake on Chocolate Day.",
    ],
    stories: [
      {
        heading: "A gift they can keep for the evening",
        paragraphs: [
          "A cake marks the day itself. Flowers last longer in the room, and a hamper gives them a few things to share.",
          "Standard delivery is 5 business days with the shipping charge shown on the product. Order before the last few days of the week if February 11 matters.",
        ],
      },
    ],
    faqs: [
      {
        q: "What gifts are available for Promise Day?",
        a: "Every cake, flower arrangement, and gourmet hamper. This page leads with cakes.",
      },
      {
        q: "Can I send one gift to two addresses?",
        a: "Place a separate order for each United States address.",
      },
    ],
  },
  "hug-day": {
    label: "Hug Day",
    title: "Hug Day Gifts to USA | Hampers, Cakes, and Flowers",
    description:
      "Send Hug Day gifts to the USA. Shop gourmet hampers, cakes, and flowers with domestic delivery from UsaRakhi.",
    h1: "Hug Day Gifts to USA",
    dateLabel: "Thursday, February 12",
    intro: [
      "Hug Day is the warm day of Valentine's week, for a partner, a parent, or a close friend you cannot reach in person. A delivered gift is the stand-in for that hug.",
      "Hampers are listed first, then cakes, then flowers. The hamper at the top is not the same one that leads Propose Day.",
    ],
    stories: [
      {
        heading: "Something they can open and share",
        paragraphs: [
          "A hamper is easy to share with the people around them. A cake does the same for a small gathering, and flowers stay as a reminder after the day.",
          "You can order from India, the UK, Canada, or anywhere else. Delivery is inside the United States.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who is a Hug Day gift for?",
        a: "A partner, spouse, parent, or close friend at a United States address.",
      },
      {
        q: "Why does this page start with a different hamper?",
        a: "Every Valentine's week page shows all flowers, cakes, and hampers. Hug Day rotates the list so the sequence is its own.",
      },
    ],
  },
  "kiss-day": {
    label: "Kiss Day",
    title: "Kiss Day Gifts to USA | Flowers, Hampers, and Cakes",
    description:
      "Send Kiss Day gifts to the USA. Shop flowers, gourmet hampers, and cakes with domestic delivery from UsaRakhi.",
    h1: "Kiss Day Gifts to USA",
    dateLabel: "Friday, February 13",
    intro: [
      "Kiss Day is the day before Valentine's Day. It is affectionate and a little playful, and it is a good moment to send something that arrives as the weekend starts.",
      "Flowers lead this page, then hampers, then cakes. The first flower is further down the flower list than on Rose Day or Teddy Day.",
    ],
    stories: [
      {
        heading: "Send it before February 14",
        paragraphs: [
          "Kiss Day falls on February 13. If you also want something in hand for February 14, order early enough for the 5 business day delivery window.",
          "The product page lists the contents, the price, and the shipping charge before you pay.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Kiss Day the same shop as Valentine's Day?",
        a: "Kiss Day has its own page. It lists every flower, cake, and hamper, in a sequence used only on this page.",
      },
      {
        q: "When should I order?",
        a: "Standard USA delivery is 5 business days. Order with time to spare before February 13. We do not guarantee a specific arrival date.",
      },
    ],
  },
};

const CATEGORY_ORDER: Record<ValentineDayId, readonly ("flowers" | "cakes" | "hampers")[]> = {
  "rose-day": ["flowers", "cakes", "hampers"],
  "propose-day": ["hampers", "flowers", "cakes"],
  "chocolate-day": ["cakes", "hampers", "flowers"],
  "teddy-day": ["flowers", "hampers", "cakes"],
  "promise-day": ["cakes", "flowers", "hampers"],
  "hug-day": ["hampers", "cakes", "flowers"],
  "kiss-day": ["flowers", "hampers", "cakes"],
};

/** Rotate each category so two pages that lead with the same type still start on a different product. */
const CATEGORY_SHIFT: Record<ValentineDayId, number> = {
  "rose-day": 0,
  "propose-day": 1,
  "chocolate-day": 1,
  "teddy-day": 3,
  "promise-day": 2,
  "hug-day": 2,
  "kiss-day": 6,
};

export function valentineDayPages(): ValentineDayPage[] {
  return valentinesWeek.map((day) => ({
    id: day.id,
    path: `/valentines-day/${day.id}`,
    ...DAY_COPY[day.id],
  }));
}

export function getValentineDayPage(id: string): ValentineDayPage | undefined {
  if (!(id in DAY_COPY)) return undefined;
  const day = id as ValentineDayId;
  return { id: day, path: `/valentines-day/${day}`, ...DAY_COPY[day] };
}

function rotate<T>(items: readonly T[], offset: number): T[] {
  if (items.length === 0) return [];
  const shift = ((offset % items.length) + items.length) % items.length;
  return [...items.slice(shift), ...items.slice(0, shift)];
}

/** Every day page lists all flowers, cakes, and hampers, each in its own sequence. */
export function productsForValentineDay(id: ValentineDayId, occasion: Product[]): Product[] {
  const groups = {
    flowers: occasion.filter((product) => product.categorySlug === "orange-county-flowers"),
    cakes: occasion.filter((product) => product.categorySlug === "orange-county-cakes"),
    hampers: occasion.filter((product) => product.categorySlug === "orange-county-hampers"),
  };
  const shift = CATEGORY_SHIFT[id];
  return CATEGORY_ORDER[id].flatMap((key) => rotate(groups[key], shift));
}
