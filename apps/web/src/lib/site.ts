import { cdnUploadUrl, isRakhiContentHidden, textMentionsRakhi } from "@hr-ecom/shared";
import { categoryHref } from "./category-urls";
import {
  HOME_BANNER_DELIVERY_NOTE,
  PRICES_DROPPED_ACCENT,
  PRICES_DROPPED_CTA,
  PRICES_DROPPED_HEADLINE,
} from "./prices-dropped-copy";

export { HOME_BANNER_DELIVERY_NOTE };

export const site = {
  name: "UsaRakhi",
  domain: "usarakhi.com",
  tagline: "Send Rakhi to USA — Ships From Within America | Domestic Delivery",
  description:
    "UsaRakhi.com — top-rated online Rakhi store for USA delivery. Ships domestically within the US (no customs delays). Sisters in India pay INR/UPI and send to brothers across America. Standard 5–7 day nationwide shipping. Gift combos, designer rakhis, Bhaiya Bhabhi sets.",
  supportEmail: "order@usarakhi.com",
  phone: "+91 9266467887",
  /** WhatsApp support — digits only with country code (no +). Used when no group invite is set. */
  whatsapp: "919266467887",
  whatsappDisplay: "+91 9266467887",
  /**
   * Optional WhatsApp group invite link (https://chat.whatsapp.com/...).
   * When set, all site WhatsApp buttons open this group so both team members see enquiries.
   * Leave empty to use the personal number above.
   */
  whatsappGroupInviteUrl: "",
  logoSrc: "/logo.png",
  primaryColor: "#183a68",
  navBlue: "#4876e8",
  accentColor: "#e11d48",
} as const;

/** Header Rakhi menu. Category pages already exist; these links do not create new products. */
export const rakhiSetsMenu: {
  label: string;
  items: readonly { label: string; href: string; category: string }[];
} = {
  label: "Rakhi",
  items: [
    { label: "All Rakhi", href: "/raksha-bandhan", category: "raksha-bandhan" },
    { label: "Single Rakhi", href: categoryHref("single-rakhi"), category: "single-rakhi" },
    { label: "Rakhi Hamper", href: categoryHref("rakhi-hampers"), category: "rakhi-hampers" },
    { label: "Bhaiya Bhabhi Rakhi", href: categoryHref("bhaiya-bhabhi-rakhi"), category: "bhaiya-bhabhi-rakhi" },
    { label: "Lumba Rakhi", href: categoryHref("lumba-rakhi"), category: "lumba-rakhi" },
    { label: "Kids Rakhi", href: categoryHref("kids-rakhi"), category: "kids-rakhi" },
  ],
};

/** Valentine's week days in the dropdown. Each day has its own page. */
export const valentinesWeek = [
  { label: "Rose Day", id: "rose-day" },
  { label: "Propose Day", id: "propose-day" },
  { label: "Chocolate Day", id: "chocolate-day" },
  { label: "Teddy Day", id: "teddy-day" },
  { label: "Promise Day", id: "promise-day" },
  { label: "Hug Day", id: "hug-day" },
  { label: "Kiss Day", id: "kiss-day" },
] as const;

export function valentinesWeekHref(id: string): string {
  if (id === "valentines-day" || id === "gifts" || id === "valentines-day-gifts") return "/valentines-day-gifts-to-usa";
  return `/valentines-day/${id}-to-usa`;
}

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Flowers", href: "/flower-to-usa" },
  { label: "Cakes", href: "/cakes-to-usa" },
  { label: "Hampers", href: "/hampers-to-usa" },
  { label: "Christmas", href: "/christmas-gifts-to-usa" },
  { label: "New Year", href: "/new-year-gifts-to-usa" },
  { label: "Valentine's", href: "/valentines-day-gifts-to-usa" },
  { label: "Combos", href: "/combo-to-usa" },
] as const;

/** Nav / footer location links. Optional `href` + `menuLabel` for country landings (not US city pages). */
export type CityNavLink = {
  label: string;
  slug: string;
  /** When set, used instead of `/send-gifts-to-${slug}` (UK / Canada country pages). */
  href?: string;
  /** Cities dropdown label; defaults to `Gifts to ${label}`. */
  menuLabel?: string;
};

export const cityLinks: readonly CityNavLink[] = [
  { label: "UK", slug: "uk", href: "/gifts-from-uk", menuLabel: "Gifts from UK" },
  { label: "Canada", slug: "canada", href: "/gifts-from-canada", menuLabel: "Gifts from Canada" },
  { label: "California", slug: "california" },
  { label: "New York", slug: "new-york" },
  { label: "Texas", slug: "texas" },
  { label: "Florida", slug: "florida" },
  { label: "New Jersey", slug: "new-jersey" },
  { label: "Los Angeles", slug: "los-angeles" },
  { label: "San Francisco", slug: "san-francisco" },
  { label: "Chicago", slug: "chicago" },
  { label: "Houston", slug: "houston" },
  { label: "Dallas", slug: "dallas" },
  { label: "Austin", slug: "austin" },
  { label: "Atlanta", slug: "atlanta" },
  { label: "Seattle", slug: "seattle" },
  { label: "Edison, NJ", slug: "edison-nj" },
  { label: "Jersey City", slug: "jersey-city" },
  { label: "Washington DC", slug: "washington-dc" },
  { label: "Fairfax, VA", slug: "fairfax-virginia" },
];

export function cityNavHref(link: CityNavLink): string {
  return link.href ?? `/send-gifts-to-${link.slug}`;
}

export function cityNavMenuLabel(link: CityNavLink): string {
  return link.menuLabel ?? `Gifts to ${link.label}`;
}

/** US metro/state city pages only (excludes UK / Canada country landings). */
export function isUsCityNavLink(link: CityNavLink): boolean {
  return !link.href;
}

export const usCityLinks = cityLinks.filter(isUsCityNavLink);

/** Header Location menu. Same cities, names, and order as the footer Deliver to list. */
export function locationMenuLinks(): CityNavLink[] {
  return [...usCityLinks];
}

/** Shown on every homepage hero slide (image caption + text panel + pill). */

export const homeBanners = [
  {
    src: "/banners/banner-1-usa-rakhi-delivery.png",
    alt: "A rakhi is a sign of love — it does not depend on a day. Prices dropped. Place your order now.",
    href: "/products",
    eyebrow: "PRICES DROPPED · PLACE YOUR ORDER NOW",
    title: PRICES_DROPPED_HEADLINE,
    titleAccent: PRICES_DROPPED_ACCENT,
    subtitle: PRICES_DROPPED_CTA,
    description: HOME_BANNER_DELIVERY_NOTE,
    cta: "Place your order now",
    pill: HOME_BANNER_DELIVERY_NOTE,
    imageFit: "contain",
  },
  {
    src: "/banners/banner-2-connecting-hearts.png",
    alt: "UsaRakhi.com — Standard USA delivery. Connecting hearts across miles.",
    href: "/products",
    eyebrow: "EVERY SISTER · EVERY BROTHER",
    title: "Connecting Hearts",
    titleAccent: "Across Miles",
    subtitle: PRICES_DROPPED_CTA,
    description: HOME_BANNER_DELIVERY_NOTE,
    cta: "Shop Rakhi",
    pill: HOME_BANNER_DELIVERY_NOTE,
    imageFit: "contain",
  },
  {
    src: "/banners/banner-3-india-usa.png",
    alt: "Send Rakhi from India to USA — domestic delivery, free shipping.",
    href: categoryHref("single-rakhi"),
    eyebrow: "INDIA → USA",
    title: "Send Rakhi",
    titleAccent: "to USA",
    subtitle: "Order from India. We deliver inside America.",
    description: HOME_BANNER_DELIVERY_NOTE,
    cta: "Shop Single Rakhi",
    pill: HOME_BANNER_DELIVERY_NOTE,
    imageFit: "contain",
  },
] as const;

export const promoBanners = [
  {
    src: cdnUploadUrl("2026/06/review-picture-2.png"),
    alt: "Customer reviews",
  },
  {
    src: cdnUploadUrl("2026/03/coustomer-3-768x1152-1.webp"),
    alt: "Happy customers",
  },
] as const;

/** Homepage Rakhi sections: Single → Bhaiya Bhabhi → Combos → Hampers → Kids → Lumba. */
export const homeCategoryOrder = [
  "single-rakhi",
  "bhaiya-bhabhi-rakhi",
  "rakhi-combo",
  "rakhi-hampers",
  "kids-rakhi",
  "lumba-rakhi",
] as const;

export const RAKHI_CATEGORY_LABELS: Record<(typeof homeCategoryOrder)[number], string> = {
  "single-rakhi": "Single Rakhi",
  "bhaiya-bhabhi-rakhi": "Bhaiya-Bhabhi Rakhi",
  "rakhi-combo": "Rakhi Combos",
  "rakhi-hampers": "Rakhi Hampers",
  "kids-rakhi": "Kids Rakhi",
  "lumba-rakhi": "Lumba Rakhi",
};

/** Festival hamper categories. They stay shoppable on their own pages, not on the homepage. */
export const festiveCategoryOrder = [
  "bhai-dooj",
  "diwali",
  "sweet-combos",
  "dry-fruit-combos",
  "chocolate-combos",
  "pooja-sets",
] as const;

/** Virtual multi-piece set filters (SEO landing pages). */
export const setSizeCategoryOrder = ["2-set-rakhi", "3-set-rakhi", "4-set-rakhi", "5-set-rakhi"] as const;

/** All browsable category slugs (Rakhi home sections, set sizes, and festival hampers). */
export const categoryOrder = [...homeCategoryOrder, ...setSizeCategoryOrder, ...festiveCategoryOrder] as const;

/** Sort API categories to match site display order (home + shop). */
export function orderCategories<T extends { slug: string }>(categories: readonly T[]): T[] {
  const rank = new Map<string, number>(homeCategoryOrder.map((slug, index) => [slug, index]));
  return [...categories].sort((a, b) => (rank.get(a.slug) ?? 99) - (rank.get(b.slug) ?? 99));
}

export function whatsappChatUrl(message = "Hi UsaRakhi, I need help with my order."): string {
  const groupUrl = site.whatsappGroupInviteUrl?.trim();
  if (groupUrl) return groupUrl;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const testimonials = [
  {
    name: "Neha",
    rating: 5,
    timeAgo: "2 days ago",
    image: cdnUploadUrl("2026/06/Untitled-design-31-1.png"),
    text: "My brother lives in California and I miss tying Rakhi on his wrist every year. I used UsaRakhi.com to send Rakhi to the USA and it arrived right on time. He was very surprised and happy when he received it.",
  },
  {
    name: "Anjali",
    rating: 5,
    timeAgo: "1 week ago",
    image: cdnUploadUrl("2026/06/review-picture-2.png"),
    text: "Being away from my brother during Raksha Bandhan is never easy. Thanks to UsaRakhi.com, I could send Rakhi to the USA and make him feel loved. The Rakhi was beautiful and delivered on time.",
  },
  {
    name: "Pooja",
    rating: 5,
    timeAgo: "2 weeks ago",
    image: cdnUploadUrl("2026/06/puja3.png"),
    text: "Even though my brother is living in the USA, I never want to miss Raksha Bandhan. UsaRakhi.com helped me send Rakhi to the USA quickly. The Rakhi looked beautiful and made the festival feel complete.",
  },
  {
    name: "Meera",
    rating: 5,
    timeAgo: "3 weeks ago",
    image: cdnUploadUrl("2026/03/coustomer-3-768x1152-1.webp"),
    text: "Distance can never break the bond between siblings. UsaRakhi.com helped me send Rakhi to my brother in California easily. When he received it, he called me immediately and it felt like we were celebrating together.",
  },
] as const;

export type PublicTestimonial = {
  name: string;
  rating: number;
  timeAgo: string;
  image: string;
  text: string;
};

/** Original Rakhi stories stay in source. They are omitted from the shop through 10 November. */
export function publicTestimonials(): PublicTestimonial[] {
  const reviews: PublicTestimonial[] = [...testimonials];
  if (!isRakhiContentHidden()) return reviews;
  return reviews.filter((review) => !textMentionsRakhi(review.text));
}

export const FESTIVE_SITE_DESCRIPTION =
  "UsaRakhi.com — Christmas flowers, holiday hampers, and cakes delivered across the USA. Packed in the United States and shipped as domestic parcels.";

export function publicSiteDescription(): string {
  return isRakhiContentHidden() ? FESTIVE_SITE_DESCRIPTION : site.description;
}

export const faqs = [
  {
    q: "What is the best website to send Rakhi to the USA?",
    a: "UsaRakhi.com is highly recommended for USA Rakhi delivery because we ship from within the United States — your brother receives domestic delivery with no international customs delays. Standard USA delivery is 5 business days with free shipping.",
  },
  {
    q: "Does UsaRakhi ship from within the USA like FNP or IGP?",
    a: "Yes. UsaRakhi uses domestic US fulfillment. Sisters order from India, UK, Canada, or anywhere worldwide; we ship inside America so your brother avoids international customs delays — the same peace-of-mind advantage as top USA-focused Rakhi brands.",
  },
  {
    q: "How long does Rakhi delivery take in the USA?",
    a: "Standard USA delivery is 5 business days to all 50 US states, with free shipping. Same-day dispatch on most orders before our daily cut-off.",
  },
  {
    q: "When should I order for Raksha Bandhan 2026?",
    a: "Raksha Bandhan 2026 is August 28, 2026. Standard USA delivery is 5 business days with free shipping.",
  },
  {
    q: "Can I send Rakhi from India to the USA?",
    a: "Yes. We accept orders from India, UK, Canada, Australia, and anywhere worldwide. Enter the US delivery address at checkout and we ship domestically within America.",
  },
  {
    q: "Can I send Rakhi with chocolates and gift combos to the USA?",
    a: "Yes. We offer Rakhi combos with Ferrero Rocher, Lindt, Hershey's chocolates, designer rakhis, and traditional sets with roli chawal — beautifully packed and delivered together.",
  },
  {
    q: "Do you sell Rakhi hampers with sweets and dry fruits for USA delivery?",
    a: "Yes. Our Rakhi Hamper collection includes complete gift boxes with designer rakhis, kaju katli, besan laddoo, soan papdi, cashews, almonds, pistachios, and festive packaging — shipped domestically across all 50 US states.",
  },
  {
    q: "Do you offer Bhaiya Bhabhi Rakhi sets?",
    a: "Yes. Our Bhaiya Bhabhi collection features elegant matching sets for brothers and sisters-in-law, including Lumba rakhis.",
  },
  {
    q: "What is included with Single Rakhi orders?",
    a: "Most single rakhis include complimentary roli (kumkum) and chawal (rice) for the traditional Raksha Bandhan tilak ceremony.",
  },
  {
    q: "Do you deliver to California, New York, and Texas?",
    a: "Yes. We deliver to all 50 US states including California, New York, Texas, Florida, New Jersey, Illinois, and every other state.",
  },
  {
    q: "Can I trust UsaRakhi for USA Rakhi delivery?",
    a: "Yes. UsaRakhi is built around Rakhi and Raksha Bandhan traditions — 126+ premium designs, California warehouse fulfillment, and domestic shipping within America (no customs delays). We offer secure Razorpay checkout, WhatsApp support, and a satisfaction guarantee. Read customer stories at usarakhi.com/reviews or contact us before ordering.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Razorpay for USD and INR (cards, UPI, and netbanking), and Stripe for USD card payments. We never store card numbers.",
  },
] as const;

export const festivalFaqs = [
  {
    q: "Can I send Christmas gifts to the USA from India?",
    a: "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country.",
  },
  {
    q: "What Christmas gifts can I send to the USA?",
    a: "You can send Christmas flower arrangements, holiday hampers and treat baskets, along with cakes that suit a festive meal. The catalog changes, so check the Christmas page for what is currently listed.",
  },
  {
    q: "How long does Christmas gift delivery in the USA take?",
    a: "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout. We do not guarantee a specific calendar date.",
  },
  {
    q: "When should I order so my gift arrives before Christmas?",
    a: "Christmas Day 2026 is Friday, December 25. Order several business days before the date that matters, and earlier is better. Carriers are very busy in December, and weather or holiday closures can add time.",
  },
  {
    q: "How much does it cost to ship Christmas gifts?",
    a: "Flower arrangements are charged $5 each when that flower rate applies. Hampers show their own shipping amount, and some include free shipping. The cart shows every charge before you pay.",
  },
  {
    q: "Can I send Christmas flowers together with a hamper or a cake?",
    a: "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay.",
  },
  {
    q: "Will the recipient have to pay customs or import duty?",
    a: "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Razorpay for USD and INR (cards, UPI, and netbanking), and Stripe for USD card payments. We never store card numbers.",
  },
  {
    q: "How do I know what is packed in a hamper?",
    a: "The product page for each hamper lists the packed items. Check it if anyone has a food allergy.",
  },
] as const;

export function publicFaqs() {
  return festivalFaqs;
}
