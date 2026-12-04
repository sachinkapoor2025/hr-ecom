export type GiftTypeFaq = { q: string; a: string };

export type GiftTypeSection = {
  heading: string;
  paragraphs: string[];
  items?: string[];
  afterItems?: string[];
};

export type GiftTypePageCopy = {
  path: string;
  breadcrumb: string;
  h1: string;
  paragraphs: string[];
  sections: GiftTypeSection[];
  faqs: GiftTypeFaq[];
  related: { href: string; label: string }[];
  links?: { phrase: string; href: string }[];
};

export { flowersPageCopy, cakesPageCopy, hampersPageCopy } from "./document-pages";

const christmasRelated = [
  { href: "/christmas-gifts-to-usa", label: "Christmas gifts" },
  { href: "/flower-to-usa", label: "Flowers" },
  { href: "/hampers-to-usa", label: "Hampers" },
];

const newYearRelated = [
  { href: "/new-year-gifts-to-usa", label: "New Year gifts" },
  { href: "/cakes-to-usa", label: "Cakes" },
  { href: "/hampers-to-usa", label: "Hampers" },
];

export const sendChristmasFromIndiaCopy: GiftTypePageCopy = {
  path: "/send-christmas-gifts-from-india",
  breadcrumb: "Send Christmas Gifts from India",
  h1: "Send Christmas Gifts from India",
  paragraphs: [
    "Order Christmas gifts from India for a family address in the United States. The cards above are the Christmas flowers, cakes, and hampers in the current catalog. The photo, name, and price match the product page.",
    "Enter the US street, city, state, and ZIP at checkout. Pay in INR or USD. The gift is packed in the United States and shipped inside the country.",
  ],
  sections: [
    {
      heading: "How an order from India works",
      paragraphs: [
        "Choose a gift, add it to the cart, and open checkout. The delivery address is the United States address where the gift should arrive. Shipping choices and charges are shown there before you pay.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I pay in INR from India?",
      a: "Yes. Checkout accepts INR and USD. The gift still ships to the United States address you enter.",
    },
    {
      q: "Does the parcel leave India?",
      a: "No. UsaRakhi packs the order in the United States and sends it as a domestic parcel.",
    },
  ],
  related: christmasRelated,
};

export const sendChristmasWorldwideCopy: GiftTypePageCopy = {
  path: "/send-christmas-gifts-worldwide",
  breadcrumb: "Send Christmas Gifts Worldwide",
  h1: "Send Christmas Gifts Worldwide",
  paragraphs: [
    "Send a Christmas gift to the United States from wherever you are. The cards above are the Christmas gifts currently listed. Open a card to see the photo, the price, and what is packed.",
    "Family in the UK, Canada, Australia, or another country can place the order online. Delivery is to a United States address, and the parcel ships inside the United States.",
  ],
  sections: [
    {
      heading: "Before you check out",
      paragraphs: [
        "Confirm the recipient’s apartment number and ZIP. Shipping is calculated on the checkout page for the gifts in the cart.",
      ],
    },
  ],
  faqs: [
    {
      q: "Which countries can place an order?",
      a: "You can order from outside the United States. The delivery address must be in the United States.",
    },
    {
      q: "Where are the Christmas gifts listed?",
      a: "On this page and on the Christmas gifts page. Both use the same catalog names and prices.",
    },
  ],
  related: christmasRelated,
};

export const sendNewYearFromIndiaCopy: GiftTypePageCopy = {
  path: "/send-new-year-gifts-from-india",
  breadcrumb: "Send New Year Gifts from India",
  h1: "Send New Year Gifts from India",
  paragraphs: [
    "Send a New Year gift from India to someone in the United States. The cards above are the New Year flowers, cakes, and hampers in the current catalog.",
    "Checkout takes a US delivery address. Payment can be completed in INR or USD, and the gift is packed in the United States.",
  ],
  sections: [
    {
      heading: "What to send",
      paragraphs: [
        "Open a product to read the description. A flower arrangement, a cake, or a hamper is packed as that listing describes it.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I order a New Year gift from India?",
      a: "Yes. Enter the United States address at checkout. UsaRakhi ships the gift inside the United States.",
    },
    {
      q: "When is shipping shown?",
      a: "On the checkout page, after the delivery address and before payment.",
    },
  ],
  related: newYearRelated,
};

export const sendNewYearWorldwideCopy: GiftTypePageCopy = {
  path: "/send-new-year-gifts-worldwide",
  breadcrumb: "Send New Year Gifts Worldwide",
  h1: "Send New Year Gifts Worldwide",
  paragraphs: [
    "Send New Year gifts to a United States address from anywhere in the world. The cards above are the New Year gifts in the catalog, with the same names and prices as the product pages.",
    "Use the New Year page when you want the full celebration collection. This page is for shoppers ordering from outside the United States.",
  ],
  sections: [
    {
      heading: "Placing the order",
      paragraphs: [
        "Add a gift to the cart and continue to checkout. The shipping method and charge are confirmed there, then you pay in USD or INR.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do you deliver New Year gifts outside the USA?",
      a: "Delivery is to United States addresses. The person placing the order can be in another country.",
    },
    {
      q: "Are these the same gifts as the New Year page?",
      a: "Yes. The product names, photos, and prices are the current New Year catalog.",
    },
  ],
  related: newYearRelated,
};
