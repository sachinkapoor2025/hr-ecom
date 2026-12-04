import {
  ORANGE_COUNTY_CAKE_NEXT_DAY_USD,
  ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD,
  ORANGE_COUNTY_CAKE_SECOND_DAY_USD,
  ORANGE_COUNTY_FLOWER_SHIPPING_USD,
  ORANGE_COUNTY_HAMPER_SHIPPING_USD,
} from "@hr-ecom/shared";

export type GiftTypeFaq = { q: string; a: string };

export type GiftTypeSection = {
  heading: string;
  paragraphs: string[];
};

export type GiftTypePageCopy = {
  path: string;
  breadcrumb: string;
  h1: string;
  paragraphs: string[];
  sections: GiftTypeSection[];
  faqs: GiftTypeFaq[];
  related: { href: string; label: string }[];
};

function money(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

const flowerShipping = money(ORANGE_COUNTY_FLOWER_SHIPPING_USD);
const cakeNext = money(ORANGE_COUNTY_CAKE_NEXT_DAY_USD);
const cakeSecond = money(ORANGE_COUNTY_CAKE_SECOND_DAY_USD);
const cakeSaturday = money(ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD);
const festiveFlavors = money(ORANGE_COUNTY_HAMPER_SHIPPING_USD.TFCC2608);
const festiveGold = money(ORANGE_COUNTY_HAMPER_SHIPPING_USD.TFCC2609);

export const flowersPageCopy: GiftTypePageCopy = {
  path: "/flowers",
  breadcrumb: "Flowers",
  h1: "Flowers to USA",
  paragraphs: [
    "Send a flower arrangement to a United States address. The cards above are the arrangements in the current catalog. Each photo, name, and price matches the product page.",
    "You can order from India or from anywhere else. Enter the recipient’s street address, city, state, and ZIP at checkout. The arrangement is packed in the United States and shipped as a domestic parcel.",
    "Open an arrangement before you add it to the cart. The product page is where the description lists the flowers, the vase, and whether the arrangement is fresh or a lasting display. Luxury Bloom Vase Hamper is labeled (Not Real) because that listing is an artificial arrangement.",
  ],
  sections: [
    {
      heading: "Arrangements on this page",
      paragraphs: [
        "The grid includes bouquets such as Sweet Moments Bouquet, Blush & Bloom Bouquet, Pink Love Bouquet, and Love in Full Bloom, plus Christmas arrangements such as Christmas Cottage Charm, Crimson Christmas, and Peppermint Striped Stargazer Lilies.",
        "A product title is the arrangement that gets packed. Seasonal flowers can vary in size, shape, and color when the product page says so.",
      ],
    },
    {
      heading: "How to order",
      paragraphs: [
        "Choose an arrangement, then use Add to cart. When you are ready, open the cart, enter the US delivery address, and pay in USD or INR with the same checkout used for the rest of the shop.",
        `Flower arrangements in this catalog are charged ${flowerShipping} each when that flower rate applies. The cart shows the shipping amount before you pay. Transit is about 5 business days after the order leaves our team. A rural route or a missing apartment number can add time.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Can I send flowers to the USA from India?",
      a: "Yes. Place the order on UsaRakhi and enter a United States delivery address. The arrangement is packed in the United States and shipped inside the country.",
    },
    {
      q: "How long do flower arrangements take?",
      a: "Flower transit is about 5 business days after the order leaves our team. Checkout shows the estimate for the address you enter. We do not guarantee a specific calendar date.",
    },
    {
      q: "Where do I see the price and what is included?",
      a: "The card shows the website price. The product page repeats that price and lists what is in the arrangement, including a vase when that listing includes one.",
    },
    {
      q: "Are all of the flowers fresh?",
      a: "Read the product name and description. Luxury Bloom Vase Hamper (Not Real) is an artificial arrangement. Other listings describe the flowers in that bouquet.",
    },
  ],
  related: [
    { href: "/cakes", label: "Cakes" },
    { href: "/hampers", label: "Hampers" },
    { href: "/shipping", label: "Shipping policy" },
  ],
};

export const cakesPageCopy: GiftTypePageCopy = {
  path: "/cakes",
  breadcrumb: "Cakes",
  h1: "Cakes to USA",
  paragraphs: [
    "Send a cake to a United States address. The cards above are the cakes in the current catalog: New York Cheesecake, Cookies and Cream Cheesecake, Carrot Cake, Tiramisu Classico Cake, Red Velvet Chocolate Cake, and Triple Chocolate Enrobed Brownie Cake.",
    "The price on the card is the website price for the cake. Cake delivery is a separate charge, chosen at checkout, and it is added on top of any flower or hamper shipping in the same order.",
    "Open a cake to read the size and the ingredients listed for that product. The New York Cheesecake listing, for example, is a 7-inch cake and lists milk, wheat, soy, and eggs.",
  ],
  sections: [
    {
      heading: "Cake delivery",
      paragraphs: [
        `At checkout, choose one method per cake: Next Day ${cakeNext}, 2nd Day ${cakeSecond}, or Saturday Next Day ${cakeSaturday}. Saturday 2nd Day is not offered.`,
        "The arrival estimate includes packing time and the method you select. Most orders are prepared the same business day or the next business day. Weekends are not processing days.",
      ],
    },
    {
      heading: "How to order",
      paragraphs: [
        "Add the cake to your cart, enter the US street address, and pay in USD or INR. If you are ordering from India, the cake still ships inside the United States to the address you enter.",
        "A printed note can be added when checkout offers one. The product page is the list of what is in the box.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is cake delivery included in the cake price?",
      a: `The card price is the cake. Delivery is chosen at checkout: Next Day ${cakeNext}, 2nd Day ${cakeSecond}, or Saturday Next Day ${cakeSaturday}.`,
    },
    {
      q: "Can I send a cake to any US state?",
      a: "Yes. Cakes ship to United States addresses. The method you select at checkout sets the delivery estimate.",
    },
    {
      q: "What if I also order flowers or a hamper?",
      a: "Cake delivery is charged separately and added to the flower or hamper shipping in that order. The cart shows each charge before you pay.",
    },
    {
      q: "Where are the ingredients listed?",
      a: "On the product page for that cake. Check that listing if the recipient has a food allergy.",
    },
  ],
  related: [
    { href: "/flowers", label: "Flowers" },
    { href: "/hampers", label: "Hampers" },
    { href: "/shipping", label: "Shipping policy" },
  ],
};

export const hampersPageCopy: GiftTypePageCopy = {
  path: "/hampers",
  breadcrumb: "Hampers",
  h1: "Hampers to USA",
  paragraphs: [
    "Send a gourmet hamper to a United States address. The cards above are the hampers in the current catalog. The photo, name, and price on each card match the product page.",
    "A hamper is a packed assortment. Festive Flavors Collection, Festive Flavors & Gold, Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket sit alongside the Christmas hampers, including Merry Strawberry Chocolate Box and The Holiday Dessert Tower.",
    "Open the hamper before you order. The product page lists the items packed in that box. The title is the hamper that ships.",
  ],
  sections: [
    {
      heading: "Hamper shipping",
      paragraphs: [
        `Festive Flavors Collection ships for ${festiveFlavors}. Festive Flavors & Gold ships for ${festiveGold}. Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket include free shipping.`,
        "Other hampers on this page show their shipping charge in the cart before you pay. Hamper transit is about 5 business days after the order leaves our team.",
      ],
    },
    {
      heading: "How to order",
      paragraphs: [
        "Choose a hamper, add it to the cart, and enter the recipient’s US address. Payment is in USD or INR. Orders placed from India are still packed in the United States and delivered inside the country.",
        "If the same order also includes flowers or a cake, each gift keeps its own shipping charge. The cart adds them together before you pay.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is inside a hamper?",
      a: "The product page for that hamper lists the packed items. Weights and brands are only what that listing states.",
    },
    {
      q: "Which hampers include free shipping?",
      a: "Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket include free shipping. Festive Flavors Collection and Festive Flavors & Gold have their own shipping amounts, shown above and on the shipping page.",
    },
    {
      q: "Can I send a hamper from India to a US address?",
      a: "Yes. Enter the United States delivery address at checkout. The hamper is packed in the United States and shipped domestically.",
    },
    {
      q: "How long does a hamper take?",
      a: "Hamper transit is about 5 business days after the order leaves our team. Checkout shows the estimate for the address you enter.",
    },
  ],
  related: [
    { href: "/flowers", label: "Flowers" },
    { href: "/cakes", label: "Cakes" },
    { href: "/shipping", label: "Shipping policy" },
  ],
};

const christmasRelated = [
  { href: "/christmas-gifts-to-usa", label: "Christmas gifts" },
  { href: "/flowers", label: "Flowers" },
  { href: "/hampers", label: "Hampers" },
];

const newYearRelated = [
  { href: "/new-year-gifts-to-usa", label: "New Year gifts" },
  { href: "/cakes", label: "Cakes" },
  { href: "/hampers", label: "Hampers" },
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
