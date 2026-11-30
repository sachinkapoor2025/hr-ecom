import type { Metadata } from "next";
import { SeasonalOccasionLanding, type SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import { categoryHref } from "@/lib/category-urls";
import { resolveImageUrl } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { productHasListingImage } from "@/lib/product-listing";
import { loadProducts } from "@/lib/product-loader";
import { isBhaiDoojLandingGift } from "@/lib/seasonal-gifts";
import type { Product } from "@hr-ecom/shared";

const copy: SeasonalPageCopy = {
  path: "/bhai-dooj",
  breadcrumb: "Bhai Dooj",
  eyebrow: "Bhai Dooj gifts",
  h1: "Bhai Dooj Gifts to USA",
  lead:
    "Send Bhai Dooj gifts to a brother in the USA. UsaRakhi ships in-stock Bhai Dooj boxes from within the United States.",
  dateLabel: "Bhai Dooj",
  dateValue: "Tuesday, November 10, 2026",
  dateNote: "Standard delivery is 5 business days with free shipping",
  tone: "bhai-dooj",
  intro: [
    "Bhai Dooj closes the Diwali days with a visit, a tilak, and a gift for a brother. When he lives in the United States, the same gesture can still arrive at his door.",
    "This page lists Bhai Dooj products only. Each box keeps its catalog name, photo, price, and included list. Rakhi collections and Diwali hampers stay on their own pages.",
    "Checkout is the same as the rest of UsaRakhi: Razorpay in USD or INR, including UPI, and Stripe for USD cards. The full Bhai Dooj category stays at the Bhai Dooj gift collection.",
  ],
  introLinks: [
    { phrase: "Bhai Dooj products", href: categoryHref("bhai-dooj") },
    { phrase: "Bhai Dooj gift collection", href: categoryHref("bhai-dooj") },
  ],
  sections: [
    {
      id: "bhai-dooj-gifts",
      heading: "Bhai Dooj gifts",
      intro:
        "In-stock Bhai Dooj boxes. Open a product to see the sweets, dry fruits, or chocolates listed for that gift.",
      match: isBhaiDoojLandingGift,
    },
  ],
  bannerHeading: "A Bhai Dooj box, ready to ship",
  bannerText:
    "This Bhai Dooj gift is in the catalog today. Add it to your cart or buy it now — checkout, currency, and payment stay the same as every other UsaRakhi order.",
  stories: [
    {
      id: "send-online",
      heading: "Send Bhai Dooj Gifts to the USA Online",
      paragraphs: [
        "Choose a Bhai Dooj box, enter a United States address, and we ship it from within America.",
        "Standard delivery is 5 business days with free shipping. Order with enough time for the carrier window before November 10, 2026.",
      ],
    },
    {
      id: "what-is-inside",
      heading: "What a Bhai Dooj gift includes",
      paragraphs: [
        "The product title and the included list on that product page are the contents. A box does not include extra sweets, nuts, or chocolates unless that listing says so.",
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions About Bhai Dooj Gifts to the USA",
  faqs: [
    {
      q: "Can I send Bhai Dooj gifts to the USA from India?",
      a: "Yes. Order on this page, pay in INR with Razorpay (including UPI) or in USD, and enter a United States address. The gift ships from within the United States.",
    },
    {
      q: "What is inside a Bhai Dooj gift?",
      a: "The product name and the included list on that product page. A box does not include extra sweets, nuts, or chocolates unless that listing says so.",
    },
    {
      q: "Where is the full Bhai Dooj collection?",
      a: "This landing shows in-stock Bhai Dooj gifts. The Bhai Dooj category lists the same products for browsing and sorting.",
    },
    {
      q: "How long does Bhai Dooj gift delivery take?",
      a: "Standard USA delivery is 5 business days with free shipping. Bhai Dooj 2026 is November 10. Order early enough for that window. We do not promise a guaranteed arrival date.",
    },
  ],
  otherOccasion: {
    href: "/diwali",
    label: "Shop Diwali gifts",
    text: "Diwali hampers are on their own page, separate from these Bhai Dooj boxes.",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function loadBhaiDoojProducts(): Promise<Product[]> {
  const products = await loadProducts({ category: "bhai-dooj" }).catch(() => [] as Product[]);
  return products.filter(
    (product) => product.published !== false && productHasListingImage(product) && isBhaiDoojLandingGift(product)
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const products = await loadBhaiDoojProducts();
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: "Bhai Dooj Gifts to USA | Bhai Dooj Delivery",
    description:
      "Send Bhai Dooj gifts to the USA. Shop in-stock Bhai Dooj boxes with sweets, dry fruits, and chocolates. Domestic delivery from UsaRakhi.",
    path: "/bhai-dooj",
    keywords:
      "Bhai Dooj gifts to USA, send Bhai Dooj gifts to USA, Bhai Dooj sweets USA, Bhai Dooj gift delivery, Bhai Dooj boxes online, UsaRakhi",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function BhaiDoojPage() {
  const products = await loadBhaiDoojProducts();
  return <SeasonalOccasionLanding copy={copy} products={products} />;
}
