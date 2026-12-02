import type { Metadata } from "next";
import { SeasonalOccasionLanding, type SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import { categoryHref } from "@/lib/category-urls";
import { resolveImageUrl } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { productHasListingImage } from "@/lib/product-listing";
import { loadProducts } from "@/lib/product-loader";
import { isDiwaliLandingGift } from "@/lib/seasonal-gifts";
import type { Product } from "@hr-ecom/shared";

const copy: SeasonalPageCopy = {
  path: "/diwali",
  breadcrumb: "Diwali",
  eyebrow: "Diwali gifts",
  h1: "Diwali Gifts to USA",
  lead:
    "Send Diwali gifts to the USA from India or anywhere in the world. UsaRakhi delivers in-stock Diwali hampers from within the United States.",
  dateLabel: "Diwali",
  dateValue: "Sunday, November 8, 2026",
  dateNote: "Standard delivery is 5 business days with free shipping",
  tone: "diwali",
  intro: [
    "Diwali is the festival of lights — a time to share sweets, dry fruits, and a home that feels ready for puja. When family is in the United States and you are somewhere else, a finished hamper can still arrive at their door.",
    "This page lists Diwali hampers only. Each box keeps its catalog name, photo, and included list. Pooja pieces, toran, rangoli, and sweets appear only when that product page says they are packed inside.",
    "Checkout is the same as the rest of UsaRakhi: Razorpay in USD or INR, including UPI, and Stripe for USD cards. The full Diwali category stays at the Diwali combos collection.",
  ],
  introLinks: [
    { phrase: "Diwali hampers", href: categoryHref("diwali") },
    { phrase: "Diwali combos collection", href: categoryHref("diwali") },
  ],
  sections: [
    {
      id: "diwali-hampers",
      heading: "Diwali hampers",
      intro:
        "In-stock Diwali gift boxes. Open a product to see the thali, toran, rangoli, sweets, or dry fruits listed for that hamper.",
      match: isDiwaliLandingGift,
    },
  ],
  bannerHeading: "A Diwali box, ready to ship",
  bannerText:
    "This Diwali hamper is in the catalog today. Add it to your cart or buy it now — checkout, currency, and payment stay the same as every other UsaRakhi order.",
  stories: [
    {
      id: "send-online",
      heading: "Send Diwali Gifts to the USA Online",
      paragraphs: [
        "Distance does not have to pause the festival of lights. Choose a Diwali hamper, enter a United States address, and we ship it from within America.",
        "Standard delivery is 5 business days with free shipping. Order with enough time for the carrier window before the celebration you have in mind.",
      ],
    },
    {
      id: "what-is-inside",
      heading: "What a Diwali hamper includes",
      paragraphs: [
        "A Diwali listing may pair a pooja or decor item — a thali, toran, rangoli, or Shubh Labh — with sweets or dry fruits. The product title and the included list are the contents. We do not add extra mithai or nuts that the page does not name.",
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions About Diwali Gifts to the USA",
  faqs: [
    {
      q: "Can I send Diwali gifts to the USA from India?",
      a: "Yes. Order on this page, pay in INR with Razorpay (including UPI) or in USD, and enter a United States address. The hamper ships from within the United States.",
    },
    {
      q: "What is inside a Diwali hamper?",
      a: "The product name and the included list on that product page. A box does not include extra sweets, nuts, or pooja items unless that listing says so.",
    },
    {
      q: "Where is the full Diwali collection?",
      a: "This landing shows in-stock Diwali hampers. The Diwali combos collection lists the same category for browsing and sorting.",
    },
    {
      q: "How long does Diwali gift delivery take?",
      a: "Standard USA delivery is 5 business days with free shipping. Diwali 2026 is November 8. Order early enough for that window. We do not promise a guaranteed arrival date.",
    },
  ],
  otherOccasion: {
    href: "/christmas-gifts-to-usa",
    label: "Shop Christmas gifts",
    text: "Chocolate, dry fruit, and sweet boxes chosen for Christmas, on their own page.",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function loadDiwaliProducts(): Promise<Product[]> {
  const products = await loadProducts({ category: "diwali" }).catch(() => [] as Product[]);
  return products.filter(
    (product) => product.published !== false && productHasListingImage(product) && isDiwaliLandingGift(product)
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const products = await loadDiwaliProducts();
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: "Diwali Gifts to USA | Diwali Hampers Online",
    description:
      "Send Diwali gifts to the USA. Shop in-stock Diwali hampers with sweets, dry fruits, and pooja sets. Domestic delivery from UsaRakhi.",
    path: "/diwali",
    keywords:
      "Diwali gifts to USA, send Diwali gifts to USA, Diwali hampers USA, Diwali sweets delivery USA, Diwali gift delivery from India, UsaRakhi",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function DiwaliPage() {
  const products = await loadDiwaliProducts();
  return <SeasonalOccasionLanding copy={copy} products={products} />;
}
