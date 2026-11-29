import type { Metadata } from "next";
import { SeasonalOccasionLanding, type SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import { categoryHref } from "@/lib/category-urls";
import { resolveImageUrl } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { isValentineGift, loadSeasonalCatalog } from "@/lib/seasonal-gifts";
import {
  loadOrangeCountyOccasionProducts,
  orangeCountyOccasionSection,
} from "@/lib/orange-county-occasion";

const copy: SeasonalPageCopy = {
  path: "/valentines-day",
  breadcrumb: "Valentine's Day",
  eyebrow: "Valentine's Day",
  h1: "Valentine's Day Gifts to USA",
  lead:
    "Send Valentine's Day chocolates to the USA from India or anywhere in the world. UsaRakhi delivers in-stock chocolate boxes from within the United States.",
  dateLabel: "Valentine's Day",
  dateValue: "Saturday, February 14",
  dateNote: "Order with time to spare — standard delivery is 5 business days",
  tone: "valentine",
  intro: [
    "Valentine's Day is a chance to send something sweet to a partner, spouse, or friend in the United States, even when you cannot be in the same room.",
    "This page lists in-stock chocolate boxes from the chocolate combos collection. Each card uses the catalog name and photo, and the product page lists what is packed inside.",
    "Add to cart or buy now, then pay in USD or INR with Razorpay, including UPI, or with a USD card through Stripe. Standard delivery is 5 business days with free shipping.",
  ],
  introLinks: [
    { phrase: "chocolate combos", href: categoryHref("chocolate-combos") },
    { phrase: "chocolate boxes", href: categoryHref("chocolate-combos") },
  ],
  sections: [
    orangeCountyOccasionSection,
    {
      id: "chocolates",
      heading: "Valentine's Day chocolates",
      intro:
        "Chocolate boxes that are in stock now. A chocolate gift is a simple way to mark February 14 for someone at a US address.",
      match: isValentineGift,
    },
  ],
  bannerHeading: "A chocolate box, ready to ship",
  bannerText:
    "This chocolate gift is in the catalog today. Buy now opens the standard UsaRakhi checkout.",
  stories: [
    {
      id: "send-online",
      heading: "Send Valentine's Day Gifts to the USA Online",
      paragraphs: [
        "Choose a chocolate box, enter a United States address, and we ship it from within America. You can order from India or anywhere else.",
        "Valentine's Day is February 14. Standard delivery is 5 business days with free shipping, so order before the last week if you want a clearer window. Carrier schedules can still add a day, and we do not promise a guaranteed arrival date.",
      ],
    },
    {
      id: "who-for",
      heading: "Who these chocolate gifts suit",
      paragraphs: [
        "Chocolate boxes work for a partner, husband, wife, or a close friend. Read the included list before you add a box to the cart so the assortment matches what they like.",
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions About Valentine's Day Gifts to the USA",
  faqs: [
    {
      q: "Can I send Valentine's Day chocolates to the USA from India?",
      a: "Yes. Order on this page, pay in INR with Razorpay (including UPI) or in USD, and enter a United States address. The box ships from within the United States.",
    },
    {
      q: "What Valentine's Day gifts are available?",
      a: "In-stock chocolate boxes from the chocolate combos collection. Open a product to see the photo and the exact contents.",
    },
    {
      q: "When should I order for February 14?",
      a: "Standard USA delivery is 5 business days with free shipping. Order with time to spare before Valentine's Day. We do not guarantee a specific arrival date.",
    },
    {
      q: "Can I send a gift to more than one address?",
      a: "Yes. Place a separate order for each United States address.",
    },
  ],
  otherOccasion: {
    href: "/raksha-bandhan",
    label: "Shop Rakhi",
    text: "Designer rakhis, combos, and hampers for brothers in the USA.",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const products = (await loadSeasonalCatalog()).filter(isValentineGift);
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: "Valentine's Day Gifts to USA | Chocolate Delivery",
    description:
      "Send Valentine's Day chocolates to the USA. Shop in-stock chocolate boxes with domestic delivery from UsaRakhi.",
    path: "/valentines-day",
    keywords:
      "Valentine's Day gifts to USA, send Valentine chocolates to USA, Valentine gift delivery USA, chocolate gifts USA, UsaRakhi",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function ValentinesDayPage() {
  const seasonal = (await loadSeasonalCatalog()).filter(isValentineGift);
  const products = [...loadOrangeCountyOccasionProducts(), ...seasonal];
  return <SeasonalOccasionLanding copy={copy} products={products} />;
}
