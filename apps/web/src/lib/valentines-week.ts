import type { Product } from "@hr-ecom/shared";
import { sheetArticles } from "@/lib/content/sheet-articles";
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
  stories: readonly {
    heading: string;
    paragraphs: readonly string[];
    bullets?: readonly string[];
    after?: readonly string[];
  }[];
  faqs: readonly { q: string; a: string }[];
  links: readonly { phrase: string; href: string }[];
};

const sharedDelivery =
  "The gift is packed in the United States and shipped as a domestic parcel, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team. Flower arrangements are charged $5 each when that flower rate applies. Cakes use next-business-day, second-business-day, or Saturday delivery, and that price is shown with the calendar. Weekends are not processing days, and we do not guarantee a specific calendar date.";

const sharedFromIndia =
  "You can order from India or from any other country. Enter the recipient's street address, city, state, and ZIP, then pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States.";

const DAY_COPY: Record<ValentineDayId, Omit<ValentineDayPage, "id" | "path" | "links">> = {
  "rose-day": {
    label: "Rose Day",
    title: "Rose Day Gifts to USA",
    description:
      "Send Rose Day flowers to a United States address. Bouquets are packed in the USA and shipped as domestic parcels. Valentine's week starts Sunday, February 7, 2027.",
    h1: "Send Rose Day Gifts to USA",
    dateLabel: "Sunday, February 7, 2027",
    intro: [
      "Rose Day opens Valentine's week. If the person you want to surprise is in the United States and you are not, a bouquet at the door is the Rose Day gift. UsaRakhi packs it in the United States and ships it as a domestic parcel.",
      "Flowers lead this page. Sweet Moments Bouquet, Blush & Bloom Bouquet, Pink Love Bouquet, and Love in Full Bloom are the romantic arrangements to open first. A cake or a hamper can travel in the same cart.",
    ],
    stories: [
      {
        heading: "Rose Day flowers",
        paragraphs: [
          "Open an arrangement before you add it to the cart. The product page lists the flowers and whether a vase is included. Love Bloom & Chocolate pairs blooms with chocolate when one gift should do both. Luxury Bloom Vase Hamper (Artificial flower) is an artificial arrangement.",
          "Flower shipping is $5 per arrangement when that flower rate applies. The cart shows the amount before you pay.",
        ],
      },
      {
        heading: "How Rose Day delivery works",
        paragraphs: [
          sharedDelivery,
          "Rose Day 2027 is Sunday, February 7. Order several business days before that Sunday if the date matters. Enter the apartment or unit number and a phone number.",
        ],
      },
      {
        heading: "Order Rose Day gifts from India",
        paragraphs: [sharedFromIndia],
      },
    ],
    faqs: [
      {
        q: "Can I send Rose Day flowers to the USA from India?",
        a: "Yes. Place the order on UsaRakhi and enter a United States address. The bouquet is packed in the United States and shipped inside the country.",
      },
      {
        q: "Which flowers suit Rose Day?",
        a: "Sweet Moments Bouquet, Blush & Bloom Bouquet, Pink Love Bouquet, and Love in Full Bloom are listed for a romantic delivery. Open the product page to see the flowers in that arrangement.",
      },
      {
        q: "How long does Rose Day delivery take?",
        a: "Flowers and hampers are in transit for about 5 business days. Cakes use the delivery method you choose at checkout. We do not guarantee a specific calendar date.",
      },
      {
        q: "Will the recipient pay customs?",
        a: "No. The gift is a domestic USA parcel.",
      },
    ],
  },
  "propose-day": {
    label: "Propose Day",
    title: "Propose Day Gifts to USA",
    description:
      "Send Propose Day gifts to the USA. Gourmet hampers, flowers, and cakes are packed in the United States. Propose Day is Monday, February 8, 2027.",
    h1: "Send Propose Day Gifts to USA",
    dateLabel: "Monday, February 8, 2027",
    intro: [
      "Propose Day is for a question, a promise, or a moment you want them to open when you cannot be in the room. A hamper they can share, a bouquet on the table, or a cake for the evening all work for a United States address.",
      "Hampers lead this page. Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket ship free. Flowers and cakes follow in the same catalog.",
    ],
    stories: [
      {
        heading: "What to send on Propose Day",
        paragraphs: [
          "A hamper arrives packed and ready. Check the product page for the items inside if anyone has a food allergy. A bouquet such as Love in Full Bloom or Pink Love Bouquet sits beside it when you want flowers as well.",
          "A cake can mark the evening. New York Cheesecake and Red Velvet Chocolate Cake are listed with the other celebration cakes. Cake delivery is chosen on the product page.",
        ],
      },
      {
        heading: "How Propose Day delivery works",
        paragraphs: [
          sharedDelivery,
          "Propose Day 2027 is Monday, February 8. Most orders are prepared on the same business day or the next. Order ahead of that Monday if you want time in transit.",
        ],
      },
      {
        heading: "Order Propose Day gifts from India",
        paragraphs: [sharedFromIndia],
      },
    ],
    faqs: [
      {
        q: "Can I send a Propose Day gift to the USA from India?",
        a: "Yes. Pay in USD or INR and enter a United States address. The gift is packed in the United States.",
      },
      {
        q: "What should I send for Propose Day?",
        a: "A gourmet hamper is the first suggestion on this page, with flowers and a cake in the same order if you want both. There is no separate proposal kit beyond the gifts listed.",
      },
      {
        q: "Which hampers ship free?",
        a: "Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket ship free. Other hampers show their own shipping amount.",
      },
      {
        q: "When is Propose Day?",
        a: "Monday, February 8, 2027. Flowers and hampers take about 5 business days, so order with time to spare.",
      },
    ],
  },
  "chocolate-day": {
    label: "Chocolate Day",
    title: "Chocolate Day Gifts to USA",
    description:
      "Send Chocolate Day gifts to the USA. Chocolate hampers, celebration cakes, and flowers are packed in the United States. Chocolate Day is Tuesday, February 9, 2027.",
    h1: "Send Chocolate Day Gifts to USA",
    dateLabel: "Tuesday, February 9, 2027",
    intro: [
      "Chocolate Day is for the person who would rather open a box of sweets than another greeting. Cakes and chocolate hampers lead this page, with flowers after them for a United States address.",
      "Love Bloom & Chocolate puts flowers and chocolate in one arrangement. The Ultimate Chocolate Treat and Happy Candy Box are hamper choices. Red Velvet Chocolate Cake and Triple Chocolate Enrobed Brownie Cake are the cakes to open if chocolate should be the dessert.",
    ],
    stories: [
      {
        heading: "Chocolate, cakes, and hampers",
        paragraphs: [
          "Read the product page before you order. It lists what is packed, which matters if anyone has a food allergy. Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket ship free.",
          "Cake delivery is next-business-day, second-business-day, or Saturday. The charge is shown with the calendar and added at checkout.",
        ],
      },
      {
        heading: "How Chocolate Day delivery works",
        paragraphs: [
          sharedDelivery,
          "Chocolate Day 2027 is Tuesday, February 9. Order several business days before that Tuesday. A missing apartment number can add time.",
        ],
      },
      {
        heading: "Order Chocolate Day gifts from India",
        paragraphs: [sharedFromIndia],
      },
    ],
    faqs: [
      {
        q: "Can I send chocolate to the USA from India?",
        a: "Yes. The hamper or cake is packed in the United States and shipped as a domestic parcel. You can pay in INR, including UPI, or in USD.",
      },
      {
        q: "Which gifts are chocolate?",
        a: "Look for Love Bloom & Chocolate, The Ultimate Chocolate Treat, Happy Candy Box, Red Velvet Chocolate Cake, and Triple Chocolate Enrobed Brownie Cake. The product page is the list of what is packed.",
      },
      {
        q: "How long does Chocolate Day delivery take?",
        a: "Hampers and flowers take about 5 business days in transit. Cakes follow the delivery method you choose. We do not guarantee February 9.",
      },
      {
        q: "Can I send chocolate with flowers?",
        a: "Yes. Add them to the same cart. Each gift keeps its own shipping charge.",
      },
    ],
  },
  "teddy-day": {
    label: "Teddy Day",
    title: "Teddy Day Gifts to USA",
    description:
      "Send Teddy Day gifts to the USA. This catalog has no plush teddy. Flowers, hampers, and cakes are packed in the United States. Teddy Day is Wednesday, February 10, 2027.",
    h1: "Send Teddy Day Gifts to USA",
    dateLabel: "Wednesday, February 10, 2027",
    intro: [
      "Teddy Day usually means a plush bear. This shop does not sell a plush teddy. The Teddy Day gift here is a bouquet, a hamper, or a cake, packed in the United States for a United States address.",
      "Flowers lead the page so the gift still feels personal. Blush & Bloom Bouquet and Sweet Moments Bouquet are gentle choices. A hamper such as Gourmet Bliss Gift Basket gives them something to share when a toy is not what you want to send.",
    ],
    stories: [
      {
        heading: "What to send when there is no teddy",
        paragraphs: [
          "Choose a flower arrangement and read whether a vase is included. Add Happy Candy Box or The Ultimate Chocolate Treat if you want a sweet gift beside the flowers. Both of those hampers ship free.",
          "A cake is the other option for the evening. Tiramisu Classico Cake and New York Cheesecake are listed with the other celebration cakes.",
        ],
      },
      {
        heading: "How Teddy Day delivery works",
        paragraphs: [
          sharedDelivery,
          "Teddy Day 2027 is Wednesday, February 10. Order several business days ahead. The date you hope for is a preference, not a guaranteed arrival.",
        ],
      },
      {
        heading: "Order Teddy Day gifts from India",
        paragraphs: [sharedFromIndia],
      },
    ],
    faqs: [
      {
        q: "Do you sell a teddy bear for Teddy Day?",
        a: "No. There is no plush teddy in this catalog. Teddy Day orders use the flowers, hampers, and cakes listed on this page.",
      },
      {
        q: "What should I send instead?",
        a: "A bouquet such as Sweet Moments Bouquet or Blush & Bloom Bouquet, a free-shipping hamper such as Gourmet Bliss Gift Basket, or a celebration cake.",
      },
      {
        q: "Can I send this from India?",
        a: "Yes. Enter a United States address. The gift is packed in the United States.",
      },
      {
        q: "When is Teddy Day?",
        a: "Wednesday, February 10, 2027. Flowers and hampers take about 5 business days in transit.",
      },
    ],
  },
  "promise-day": {
    label: "Promise Day",
    title: "Promise Day Gifts to USA",
    description:
      "Send Promise Day gifts to the USA. Cakes, flowers, and hampers are packed in the United States. Promise Day is Thursday, February 11, 2027.",
    h1: "Send Promise Day Gifts to USA",
    dateLabel: "Thursday, February 11, 2027",
    intro: [
      "Promise Day is a quiet day in Valentine's week, for a commitment you want them to feel at home. A cake for the evening, flowers on the table, or a hamper the household can share all suit a United States address.",
      "Cakes lead this page. New York Cheesecake, Red Velvet Chocolate Cake, and Tiramisu Classico Cake are the celebration cakes to consider. Flowers and hampers are listed after them.",
    ],
    stories: [
      {
        heading: "A cake, then flowers",
        paragraphs: [
          "On the cake's product page, choose next-business-day, second-business-day, or Saturday delivery. The price of that method is shown with the calendar and charged separately.",
          "Love in Full Bloom and Pink Love Bouquet are the flower arrangements that pair with a Promise Day cake. Happy Candy Box ships free if you would rather send a hamper.",
        ],
      },
      {
        heading: "How Promise Day delivery works",
        paragraphs: [
          sharedDelivery,
          "Promise Day 2027 is Thursday, February 11. Order several business days before that Thursday and include the apartment or unit number.",
        ],
      },
      {
        heading: "Order Promise Day gifts from India",
        paragraphs: [sharedFromIndia],
      },
    ],
    faqs: [
      {
        q: "Can I send a Promise Day cake to the USA from India?",
        a: "Yes. Choose the cake, pick a delivery method on the product page, and enter a United States address. The cake is packed in the United States.",
      },
      {
        q: "Which cakes are listed?",
        a: "New York Cheesecake, Red Velvet Chocolate Cake, Tiramisu Classico Cake, and Triple Chocolate Enrobed Brownie Cake are among the celebration cakes. The product page is the flavor that gets packed.",
      },
      {
        q: "How is cake delivery charged?",
        a: "Next-business-day, second-business-day, and Saturday delivery each have their own price, shown with the calendar. That charge is separate from the $5 flower rate.",
      },
      {
        q: "When should I order?",
        a: "Thursday, February 11, 2027 is Promise Day. Order several business days ahead. We do not guarantee that calendar date.",
      },
    ],
  },
  "hug-day": {
    label: "Hug Day",
    title: "Hug Day Gifts to USA",
    description:
      "Send Hug Day gifts to the USA. Shareable hampers, cakes, and flowers are packed in the United States. Hug Day is Friday, February 12, 2027.",
    h1: "Send Hug Day Gifts to USA",
    dateLabel: "Friday, February 12, 2027",
    intro: [
      "Hug Day is the warm day of Valentine's week, for a partner, a parent, or a close friend you cannot reach in person. A delivered gift is the stand-in for that hug, and it is packed in the United States.",
      "A hamper is easy to share, which suits Hug Day, so hampers lead this page. Gourmet Bliss Gift Basket, The Ultimate Chocolate Treat, and Happy Candy Box ship free. Cakes and flowers are listed with them.",
    ],
    stories: [
      {
        heading: "Something they can open and share",
        paragraphs: [
          "A hamper gives the people around them something to pass around. Read the packed items if anyone has a food allergy. A cake does the same for a small gathering, and flowers stay after the box is empty.",
          "Sweet Moments Bouquet is a gentle flower choice beside a Hug Day hamper. Red Velvet Chocolate Cake is a celebration cake if the evening needs dessert.",
        ],
      },
      {
        heading: "How Hug Day delivery works",
        paragraphs: [
          sharedDelivery,
          "Hug Day 2027 is Friday, February 12. Friday is a processing day. Saturday and Sunday are not, except Saturday cake delivery. Order with time for about 5 business days in transit.",
        ],
      },
      {
        heading: "Order Hug Day gifts from India",
        paragraphs: [sharedFromIndia],
      },
    ],
    faqs: [
      {
        q: "Who is a Hug Day gift for?",
        a: "A partner, spouse, parent, or close friend at a United States address.",
      },
      {
        q: "Why does this page start with a hamper?",
        a: "A hamper is something they can open and share. Cakes and flowers are on the same page.",
      },
      {
        q: "Can I order Hug Day gifts from India?",
        a: "Yes. The gift is packed in the United States. Pay in USD or INR, including UPI.",
      },
      {
        q: "Will the recipient pay customs?",
        a: "No. Hug Day gifts ship as domestic USA parcels.",
      },
    ],
  },
  "kiss-day": {
    label: "Kiss Day",
    title: "Kiss Day Gifts to USA",
    description:
      "Send Kiss Day gifts to the USA. Flowers, hampers, and cakes are packed in the United States for the day before Valentine's Day, Saturday, February 13, 2027.",
    h1: "Send Kiss Day Gifts to USA",
    dateLabel: "Saturday, February 13, 2027",
    intro: [
      "Kiss Day is the day before Valentine's Day. It is affectionate, and it is the last weekday-week page before Sunday, February 14. Flowers lead this page, with gourmet hampers and cakes after them.",
      "Pink Love Bouquet, Blush & Bloom Bouquet, and Love in Full Bloom are the arrangements to consider. If you also want something in hand for February 14, order early enough for the 5 business day window. We do not guarantee either date.",
    ],
    stories: [
      {
        heading: "Flowers for the day before Valentine's Day",
        paragraphs: [
          "Open the arrangement to see the flowers and whether a vase is included. Love Bloom & Chocolate adds chocolate to the bouquet. Flower shipping is $5 each when that flower rate applies.",
          "A hamper such as The Ultimate Chocolate Treat can go in the same cart. Each gift keeps its own shipping charge.",
        ],
      },
      {
        heading: "How Kiss Day delivery works",
        paragraphs: [
          sharedDelivery,
          "Kiss Day 2027 is Saturday, February 13. Weekends are not processing days, except Saturday cake delivery, so an order placed on the weekend waits for the next business day before it leaves. Order earlier in the week if February 13 or February 14 matters.",
        ],
      },
      {
        heading: "Order Kiss Day gifts from India",
        paragraphs: [
          sharedFromIndia,
          "Valentine's Day itself is Sunday, February 14, 2027. The main Valentine's page lists the same flowers, hampers, and cakes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Kiss Day the same shop as Valentine's Day?",
        a: "Kiss Day has its own page. It lists the same flowers, cakes, and hampers, with flowers first. Valentine's Day 2027 is the next day, Sunday, February 14.",
      },
      {
        q: "When should I order for February 13?",
        a: "Flowers and hampers take about 5 business days in transit, and weekends are not processing days. Order with time to spare. We do not guarantee February 13.",
      },
      {
        q: "Can I send Kiss Day flowers from India?",
        a: "Yes. Enter a United States address. The bouquet is packed in the United States and shipped inside the country.",
      },
      {
        q: "Can I add a cake for the Saturday?",
        a: "Yes. Saturday cake delivery is one of the methods on the cake's product page. The price is shown with the calendar.",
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
  return valentinesWeek.map((day) => {
    const path = `/valentines-day/${day.id}-to-usa`;
    const base = {
      id: day.id,
      path,
      ...DAY_COPY[day.id],
      links: [] as { phrase: string; href: string }[],
    };
    const article = sheetArticles[path];
    if (!article) return base;
    return {
      ...base,
      title: article.title,
      description: article.description,
      h1: article.h1,
      intro: article.paragraphs,
      stories: article.sections.map((section) => ({
        heading: section.heading,
        paragraphs: section.paragraphs,
        ...(section.items.length > 0 ? { bullets: section.items } : {}),
        ...(section.afterItems.length > 0 ? { after: section.afterItems } : {}),
      })),
      faqs: article.faqs,
      links: article.links,
    };
  });
}

export function getValentineDayPage(id: string): ValentineDayPage | undefined {
  const dayId = id.endsWith("-to-usa") ? id.slice(0, -"-to-usa".length) : id;
  return valentineDayPages().find((day) => day.id === dayId);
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
