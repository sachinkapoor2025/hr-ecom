import { locationPublicPath } from "@/lib/content/seo-data";

/** SEO-rich homepage copy — Rakhi shopping and Rakhi delivery in the USA. */
export const homeSeoContent = {
  intro: {
    heading: "Send Rakhi to USA Online — Trusted Rakhi Delivery USA for Raksha Bandhan",
    paragraphs: [
      "Raksha Bandhan celebrates the lifelong bond between brothers and sisters. When your brother lives in America, tying a rakhi in person is not always possible — but the emotion behind the festival does not have to wait. UsaRakhi is a dedicated rakhi store USA sisters trust to send rakhi to USA with premium designs, reliable domestic delivery, and thoughtful packaging that honors Indian tradition.",
      "Whether you buy rakhi online USA from India, the United Kingdom, Canada, Australia, or anywhere else, we ship inside the United States to your brother's doorstep. Order rakhi to USA from India in minutes — sisters worldwide use our online rakhi store for rakhi delivery USA in 5 business days, with complimentary roli and chawal included on most rakhis for the tilak ceremony.",
      "Shop designer rakhis across Single Rakhi, Bhaiya-Bhabhi Rakhi, Rakhi Combos, rakhi gift hamper boxes with sweets and dry fruits, Kids Rakhi, and Lumba Rakhi — your one-stop rakhi shop USA for sending rakhi gifts to USA.",
    ],
  },
  categories: {
    heading: "Shop by category",
    intro: "Flowers, cakes, and hampers that are available to order for a United States address.",
    links: [
      {
        label: "Christmas flowers to USA",
        href: "/flower-to-usa",
        text: "Bouquets packed in the United States.",
      },
      {
        label: "Christmas cakes to USA",
        href: "/cakes-to-usa",
        text: "Celebration cakes. The delivery method is chosen at checkout.",
      },
      {
        label: "Hampers to USA",
        href: "/hampers-to-usa",
        text: "Gift hampers from the current catalogue.",
      },
      {
        label: "Christmas gifts to USA",
        href: "/christmas-gifts-to-usa",
        text: "Christmas flowers, cakes, and hampers.",
      },
      {
        label: "New Year gifts",
        href: "/new-year-gifts-to-usa",
        text: "New Year flowers, cakes, and hampers.",
      },
      {
        label: "Valentine's Day gifts",
        href: "/valentines-day-gifts-to-usa",
        text: "Valentine's flowers, cakes, and hampers.",
      },
    ],
  },
  delivery: {
    heading: "Rakhi Delivery Across the USA — California Warehouse and Nationwide Shipping",
    paragraphs: [
      "We deliver rakhi across California, New York, Texas, Florida, New Jersey, Illinois, and every other US state. Domestic fulfillment means your brother receives his rakhi without international customs delays. Rakhi home delivery USA includes tracking on every order.",
      "Standard USA delivery is 5 business days with free shipping. California metro areas — Los Angeles, San Jose, San Francisco, Irvine, and more — often ship faster from our US warehouse team.",
    ],
  },
  howItWorks: {
    heading: "How to Send Rakhi to Your Brother in the USA",
    steps: [
      "Choose a rakhi, combo, or hamper from the UsaRakhi shop and add it to your cart.",
      "Enter your brother's US shipping address at checkout — send rakhi to USA from India or anywhere abroad.",
      "Pay securely in USD or INR with Razorpay, including UPI, or with a USD card through Stripe.",
      "We pack your order and deliver it within the United States in 5 business days.",
      "Your brother receives a packed rakhi, ready for Raksha Bandhan.",
    ],
  },
  tradition: {
    heading: "The Meaning of Rakhi and Raksha Bandhan",
    paragraphs: [
      "On Raksha Bandhan, a sister ties a sacred thread (rakhi) on her brother's wrist as a symbol of love, protection, and blessings. The brother, in turn, promises to support and care for his sister. The ritual often includes applying roli and chawal on the forehead — which is why UsaRakhi includes these essentials with most orders.",
      "Today, millions of Indian families live across continents. Send rakhi online USA to keep the tradition alive when siblings cannot meet in person. A thoughtfully chosen rakhi — whether simple, designer, or paired with chocolates — carries the same warmth as being there on the day of the festival.",
    ],
  },
  whyUs: {
    heading: "Why Sisters Choose UsaRakhi — USA Rakhi Shop Online",
    bullets: [
      "Domestic USA shipping — rakhi delivery from within America, without customs hassle for your brother",
      "Single Rakhi, Bhaiya-Bhabhi sets, Rakhi Combos, Hampers, Kids Rakhi, and Lumba Rakhi",
      "Roli and chawal included on most orders",
      "5 business day rakhi delivery USA to all 50 states, with free shipping",
      "California warehouse for faster western US dispatch",
      "Trusted rakhi website USA for sisters sending rakhi gifts to USA",
    ],
  },
  faqs: [
    {
      q: "How long does rakhi delivery take in the USA?",
      a: "Standard USA delivery is 5 business days after dispatch to any of the 50 US states, with free shipping. California metro deliveries from our US warehouse are often faster.",
    },
    {
      q: "Can I send rakhi from India to the USA?",
      a: "Yes — buy rakhi to USA from India on UsaRakhi.com. Enter your brother's US address at checkout. We accept orders worldwide and ship domestically within America. Pay in INR with UPI or in USD.",
    },
    {
      q: "When is Raksha Bandhan 2026?",
      a: "Raksha Bandhan 2026 falls on Friday, August 28, 2026. A rakhi is a sign of love and does not have to wait for that date — you can order for delivery in the USA any time.",
    },
    {
      q: "Do rakhis include roli and chawal?",
      a: "Most single rakhis and many combos include complimentary roli and chawal for the tilak ceremony.",
    },
    {
      q: "Do you sell Rakhi hampers with sweets and dry fruits?",
      a: "Yes. Shop the Rakhi Hamper collection for gift boxes with designer rakhis, sweets, and dry fruits — delivered domestically across the USA.",
    },
    {
      q: "What is the best rakhi to send to the USA?",
      a: "Designer single rakhis, rakhi with chocolates, and Bhaiya-Bhabhi sets are popular choices. Browse Single Rakhi, Rakhi Combos, Rakhi Hampers, Kids Rakhi, Lumba Rakhi, and Bhaiya-Bhabhi Rakhi — each ships with domestic USA delivery.",
    },
  ],
  topCities: [
    { slug: "los-angeles", label: "Los Angeles" },
    { slug: "san-jose", label: "San Jose" },
    { slug: "san-francisco", label: "San Francisco" },
    { slug: "new-york", label: "New York" },
    { slug: "new-jersey", label: "New Jersey" },
    { slug: "texas", label: "Texas" },
    { slug: "chicago", label: "Chicago" },
    { slug: "houston", label: "Houston" },
  ],
} as const;

export const homeCityLinks = homeSeoContent.topCities.map((c) => ({
  ...c,
  href: locationPublicPath(c.slug),
}));
