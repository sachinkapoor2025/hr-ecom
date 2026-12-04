import type { Product } from "@hr-ecom/shared";
import type { SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import { categoryHref } from "@/lib/category-urls";

export { christmasPageCopy, newYearPageCopy } from "./document-pages";

export const valentinePageCopy: SeasonalPageCopy = {
  path: "/valentines-day-gifts-to-usa",
  breadcrumb: "Valentine's Day",
  eyebrow: "Valentine's Day",
  h1: "Valentine's Day Gifts to USA",
  lead:
    "Send Valentine's Day flowers, cakes, and gift hampers to a United States address. UsaRakhi delivers from within the United States.",
  dateLabel: "Valentine's Day",
  dateValue: "Saturday, February 14",
  dateNote: "Flowers and hampers take about 5 business days. Cakes use a separate delivery charge.",
  tone: "valentine",
  intro: [
    "Valentine's Day is a chance to send flowers, a cake, or a hamper to a partner, spouse, or friend in the United States, even when you cannot be there in person.",
    "This page is the current Valentine's catalog: flower arrangements and bouquets, gourmet hampers (including chocolate treats), and cakes. Each card uses the catalog photo, name, and price.",
    "Flower shipping is $5 per arrangement. Some hampers ship free and some have their own hamper charge. Cakes are not included in free shipping — you choose Next Day, 2nd Day, or Saturday Next Day at checkout. The week of February 7 through February 13 has its own pages, linked below.",
  ],
  introLinks: [
    { phrase: "flower arrangements", href: "/valentines-day-gifts-to-usa#flowers" },
    { phrase: "gourmet hampers", href: "/valentines-day-gifts-to-usa#hampers" },
    { phrase: "cakes", href: "/valentines-day-gifts-to-usa#cakes" },
    { phrase: "checkout", href: "/shipping" },
  ],
  sections: [
    {
      id: "flowers",
      heading: "Valentine's flowers and bouquets",
      intro:
        "Flower arrangements for a partner or spouse. The photo and name on each card match the product page. Shipping is $5 per arrangement.",
      match: (product: Product) => product.categorySlug === "orange-county-flowers",
    },
    {
      id: "hampers",
      heading: "Gift hampers and chocolate treats",
      intro:
        "Gourmet hampers, including chocolate assortments. Open a product to see what is packed. Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket ship free. The other hampers show their shipping charge on the card.",
      match: (product: Product) => product.categorySlug === "orange-county-hampers",
    },
    {
      id: "cakes",
      heading: "Valentine's cakes",
      intro:
        "Cheesecake, carrot cake, red velvet, tiramisu, and chocolate cake. Cake delivery is chosen at checkout and charged separately from flowers and hampers.",
      match: (product: Product) => product.categorySlug === "orange-county-cakes",
    },
  ],
  bannerHeading: "A Valentine's gift from the catalog",
  bannerText:
    "This product is available to order today. The name and photo match the product page. Add to cart or buy now uses the same checkout as the rest of the shop.",
  stories: [
    {
      id: "send-online",
      heading: "Send Valentine's Day Gifts to the USA",
      paragraphs: [
        "Choose flowers, a hamper, or a cake, then enter a United States address. The gift ships from within the United States. You can order from India or anywhere else.",
        "Valentine's Day is Saturday, February 14. Flowers and hampers use the standard transit window of about 5 business days, so order before the last week if that date matters. Cake delivery depends on the method you select. We do not promise a guaranteed arrival date, and holiday carrier delays can add a day.",
      ],
    },
    {
      id: "who-for",
      heading: "Flowers, chocolate hampers, and cakes",
      paragraphs: [
        "A bouquet is the classic Valentine's gift. A hamper works when you want chocolate or a few treats they can share. A cake marks the evening itself.",
        "Rose Day, Propose Day, Chocolate Day, Teddy Day, Promise Day, Hug Day, and Kiss Day each have a page with this same catalog in a different order.",
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions About Valentine's Day Gifts",
  faqs: [
    {
      q: "What Valentine's gifts can I send to the USA?",
      a: "Flower arrangements, gourmet hampers, and cakes. Chocolate is included in the hamper section where the product is a chocolate assortment. There is no separate plush teddy.",
    },
    {
      q: "How much is shipping for Valentine's flowers, hampers, and cakes?",
      a: "Flowers are $5 each. Some hampers ship free and some have a hamper charge shown on the product. Cakes use Next Day, 2nd Day, or Saturday Next Day at checkout, and that charge is separate.",
    },
    {
      q: "Can I send Valentine's gifts to the USA from India?",
      a: "Yes. Pay in INR with Razorpay, including UPI, or in USD, and enter a United States address. The gift ships from within the United States.",
    },
    {
      q: "When should I order for February 14?",
      a: "Flowers and hampers take about 5 business days in transit. Order with time to spare. Cake delivery follows the method you choose. We do not guarantee a specific arrival date.",
    },
  ],
  otherOccasion: {
    href: "/christmas-gifts-to-usa",
    label: "Shop Christmas gifts",
    text: "Flowers, hampers, cakes, chocolates, and festive boxes for Christmas Day.",
  },
};
