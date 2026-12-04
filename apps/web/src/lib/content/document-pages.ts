import type { SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import {
  isChocolateGift,
  isNewYearChocolateGift,
  isNewYearPantryGift,
  isPantryGift,
} from "@/lib/seasonal-gifts";
import { orangeCountyOccasionSection } from "@/lib/orange-county-occasion";
import type { GiftTypePageCopy } from "@/lib/content/gift-type-pages";
import catalog from "@/data/orange-county-occasion-products.json";

function product(phrase: string, slug: string) {
  return { phrase, href: `/products/${slug}` };
}

type CatalogRow = { slug?: string; published?: boolean; images?: string[] | null };

/** Slugs the storefront can actually open: published rows that have a photo. */
const availableProductSlugs = new Set(
  ((catalog as { products?: CatalogRow[] }).products ?? [])
    .filter(
      (row) =>
        row.published !== false &&
        typeof row.slug === "string" &&
        row.slug.length > 0 &&
        (row.images ?? []).some((image) => typeof image === "string" && image.trim().length > 0)
    )
    .map((row) => row.slug as string)
);

/** Product names from the catalog. Each destination is linked once on a page. */
export const catalogProductLinks = [
  product("Luxury Bloom Vase Hamper (Not Real)", "luxury-bloom-vase-hamper-not-real-tfff2601"),
  product("Luxury Bloom Vase Hamper", "luxury-bloom-vase-hamper-not-real-tfff2601"),
  product("Sweet Moments Bouquet", "sweet-moments-bouquet-tfff2602"),
  product("Blush & Bloom Bouquet", "blush-and-bloom-bouquet-tfff2603"),
  product("Pink Love Bouquet", "pink-love-bouquet-tfff2605"),
  product("Love in Full Bloom", "love-in-full-bloom-tfff2613"),
  product("Summer Sunshine", "summer-sunshine-tfff2612"),
  product("Color Splash Bouquet", "color-splash-bouquet-tfff2619"),
  product("Golden Sunset Blooms", "golden-sunset-blooms-tfff2618"),
  product("Love Bloom & Chocolate", "love-bloom-and-chocolate-tfff2617"),
  product("Christmas Cottage Charm", "christmas-cottage-charm-ch2026-01"),
  product("Crimson Christmas", "crimson-christmas-ch2026-02"),
  product("Peppermint Striped Stargazer Lilies", "peppermint-striped-stargazer-lilies-ch2026-09"),
  product("New York Cheesecake", "new-york-cheesecake-tfbw26-2"),
  product("Cookies and Cream Cheesecake", "cookies-and-cream-cheesecake-tfbw26-3"),
  product("Carrot Cake", "carrot-cake-tfbw26-4"),
  product("Tiramisu Classico Cake", "tiramisu-classico-cake-tfbw26-5"),
  product("Red Velvet Chocolate Cake", "red-velvet-chocolate-cake-tfbw26-6"),
  product("Triple Chocolate Enrobed Brownie Cake", "triple-chocolate-enrobed-brownie-cake-tfbw26-7"),
  product("Festive Flavors Collection", "festive-flavors-collection-tfcc2608"),
  product("Festive Flavors & Gold", "festive-flavors-and-gold-tfcc2609"),
  product("Happy Candy Box", "happy-candy-box-tfwgc2616"),
  product("The Ultimate Chocolate Treat", "the-ultimate-chocolate-treat-tfwgc2617"),
  product("Gourmet Bliss Gift Basket", "gourmet-bliss-gift-basket-tfwgc2619"),
  product("Merry Strawberry Chocolate Box", "merry-strawberry-chocolate-box-ch2026-04"),
  product("The Holiday Dessert Tower", "the-holiday-dessert-tower-ch2026-05"),
  product("The Holiday Sweet Collection", "the-holiday-sweet-collection-ch2026-06"),
  product("The Christmas Cozy Treats Basket", "the-christmas-cozy-treats-basket-ch2026-07"),
  product("Christmas Treat Delight - 15 Pieces", "christmas-treat-delight-15-pieces-ch2026-08"),
];

const pageLinks = [
  { phrase: "guide to ordering from India", href: "/send-rakhi-from-india" },
  { phrase: "Valentine's Day range", href: "/valentines-day-gifts-to-usa" },
  { phrase: "send Christmas flowers to USA", href: "/flower-to-usa" },
  { phrase: "Christmas gift hamper to USA", href: "/hampers-to-usa" },
  { phrase: "New Year cakes to USA", href: "/cakes-to-usa" },
  { phrase: "New Year gift hamper to USA", href: "/hampers-to-usa" },
  { phrase: "Christmas gifts to USA", href: "/christmas-gifts-to-usa" },
  { phrase: "New Year gifts to USA", href: "/new-year-gifts-to-usa" },
  { phrase: "gourmet hampers to USA", href: "/hampers-to-usa" },
  { phrase: "gift hamper to USA", href: "/hampers-to-usa" },
  { phrase: "send flowers to USA", href: "/flower-to-usa" },
  { phrase: "flowers to USA", href: "/flower-to-usa" },
  { phrase: "cakes to USA", href: "/cakes-to-usa" },
  { phrase: "shipping policy", href: "/shipping" },
];

function links() {
  const products = catalogProductLinks.filter((link) => {
    const slug = link.href.replace(/^\/products\//, "");
    return availableProductSlugs.has(slug);
  });
  return [...pageLinks, ...products];
}

export const flowersPageCopy: GiftTypePageCopy = {
  path: "/flower-to-usa",
  breadcrumb: "Flowers",
  h1: "Send Flowers to USA",
  paragraphs: [
    "Flowers say what a phone call sometimes cannot. When someone you love lives in the United States, a bouquet at their door can turn an ordinary afternoon into a memory. With UsaRakhi, you can send flowers to USA from India or from any other country: choose an arrangement, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
    "Many people like to add something sweet, so it is worth looking at cakes to USA and gourmet hampers to USA before you check out. How shipping works for each type of gift is set out in the shipping policy.",
  ],
  sections: [
    {
      heading: "Flower Arrangements You Can Send to the USA",
      paragraphs: [
        "The catalog changes through the year, and every card shows the arrangement that gets packed. At the moment you can choose from:",
      ],
      items: [
        "Everyday bouquets such as Sweet Moments Bouquet, Blush & Bloom Bouquet, Pink Love Bouquet and Love in Full Bloom.",
        "Bright, cheerful arrangements such as Summer Sunshine, Color Splash Bouquet and Golden Sunset Blooms.",
        "Flowers with chocolate, such as Love Bloom & Chocolate, for people who would like both.",
        "Christmas arrangements such as Christmas Cottage Charm, Crimson Christmas and Peppermint Striped Stargazer Lilies.",
      ],
      afterItems: [
        "Open an arrangement before you add it to the cart. The product page lists the flowers, whether a vase is included and whether the arrangement is fresh or a lasting display. Luxury Bloom Vase Hamper is labelled (Not Real) because it is an artificial arrangement.",
      ],
    },
    {
      heading: "How Flower Delivery in the USA Works",
      paragraphs: [
        "Every arrangement is packed in the United States, so there is no international customs shipment for the recipient. Flowers are in transit for about 5 business days after the order leaves our team, and the cart shows the shipping amount before you pay. Flower arrangements are charged $5 each when that flower rate applies.",
        "Most orders are prepared on the same business day or the next one, and weekends are not processing days. A rural route or a missing apartment number can add time, and we do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number.",
      ],
    },
    {
      heading: "Order Flowers Online from India",
      paragraphs: [
        "You do not need to be in the same country to send a bouquet. Choose an arrangement, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. If you are ordering from India and want to see the whole process, the guide to ordering from India explains how checkout works for an order placed abroad.",
      ],
    },
    {
      heading: "Flowers for Every Occasion",
      paragraphs: [
        "A birthday, an anniversary, a housewarming or a quiet thank-you all deserve flowers. Winter brings its own choices: the Christmas arrangements are collected under Christmas gifts to USA, and romantic bouquets for February follow in the Valentine's Day range.",
        "The weeks before Christmas, New Year and Valentine's Day are busy for carriers, and a winter storm or a holiday closure can move an arrival past the usual estimate. Order several business days before the date that matters.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I send flowers to the USA from India?",
      a: "Yes. Place the order on UsaRakhi and enter a United States delivery address. The arrangement is packed in the United States and shipped inside the country.",
    },
    {
      q: "How long does flower delivery in the USA take?",
      a: "Flower transit is about 5 business days after the order leaves our team. Checkout shows the estimate for the address you enter. We do not guarantee a specific calendar date.",
    },
    {
      q: "How much does it cost to ship flowers?",
      a: "Flower arrangements are charged $5 each when that flower rate applies. The cart shows the shipping amount before you pay.",
    },
    {
      q: "Are all of the flowers fresh?",
      a: "Read the product name and description. Luxury Bloom Vase Hamper (Not Real) is an artificial arrangement, and other listings describe the flowers in that bouquet.",
    },
    {
      q: "Will my bouquet look exactly like the photo?",
      a: "Seasonal flowers can vary in size, shape and colour when the product page says so. The title is the arrangement that gets packed.",
    },
    {
      q: "Can I send flowers together with a cake or a hamper?",
      a: "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay.",
    },
  ],
  related: [
    { href: "/cakes-to-usa", label: "Cakes" },
    { href: "/hampers-to-usa", label: "Hampers" },
    { href: "/christmas-gifts-to-usa", label: "Christmas gifts" },
    { href: "/shipping", label: "Shipping policy" },
  ],
  links: links(),
};

export const cakesPageCopy: GiftTypePageCopy = {
  path: "/cakes-to-usa",
  breadcrumb: "Cakes",
  h1: "Send Cakes to USA",
  paragraphs: [
    "Some celebrations are only complete with a cake. If a birthday, an anniversary or a family milestone is happening in the United States and you are not there, UsaRakhi helps you send a cake to USA from India or anywhere else. Choose a cake, enter the recipient's US address and pick a delivery method at checkout; the cake is packed in the United States and shipped inside the country.",
    "A cake sits well beside a bouquet from our flowers to USA range or a box from the gourmet hampers to USA, and each one is charged for shipping separately, which the cart adds up before you pay.",
  ],
  sections: [
    {
      heading: "Cakes You Can Send to the USA",
      paragraphs: ["The current catalog is a small, carefully chosen range:"],
      items: [
        "New York Cheesecake, a classic that suits birthdays and dinners alike.",
        "Cookies and Cream Cheesecake, for people who love a creamy dessert.",
        "Carrot Cake, a comforting choice for family gatherings.",
        "Tiramisu Classico Cake, for anyone who enjoys coffee-flavoured sweets.",
        "Red Velvet Chocolate Cake, a favourite for anniversaries and romantic occasions.",
        "Triple Chocolate Enrobed Brownie Cake, for serious chocolate lovers.",
      ],
      afterItems: [
        "Open a cake to read its size and ingredients. The New York Cheesecake listing, for example, is a 7-inch cake and lists milk, wheat, soy and eggs.",
      ],
    },
    {
      heading: "How Cake Delivery in the USA Works",
      paragraphs: [
        "Cakes are the only gift where you choose the delivery method yourself. At checkout, pick one method per cake: Next Day, 2nd Day or Saturday Next Day. Saturday 2nd Day is not offered. The price of each method is shown at checkout, and the arrival estimate includes packing time plus the method you select.",
        "Most orders are prepared on the same business day or the next, and weekends are not processing days. Delivery is a separate charge and is not covered by the free-shipping rule that applies to UsaRakhi gifts, so the cart will show it clearly before you pay.",
      ],
    },
    {
      heading: "Cakes for Birthdays, Anniversaries and the Festive Season",
      paragraphs: [
        "Cheesecake and red velvet are popular for birthdays and anniversaries, and the New York Cheesecake is also a natural choice for the party at the end of the year, which you can plan under New Year gifts to USA. A printed note can be added when checkout offers one.",
      ],
    },
    {
      heading: "Ordering a Cake from India",
      paragraphs: [
        "Add the cake to your cart, enter the US street address with the apartment or unit number and a phone number, and pay in USD or INR. If you are ordering from India, the cake still ships inside the United States to the address you enter, so there is no international parcel for the recipient to clear.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I send a cake to the USA from India?",
      a: "Yes. Place the order on UsaRakhi and enter a United States address. The cake is packed in the United States and delivered inside the country.",
    },
    {
      q: "Is cake delivery included in the cake price?",
      a: "No. The card price is the cake. Delivery is chosen at checkout: Next Day, 2nd Day or Saturday Next Day.",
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
      q: "Where are the ingredients and allergens listed?",
      a: "On the product page for that cake. Check the listing if the recipient has a food allergy.",
    },
    {
      q: "Can I send a cake on a Saturday?",
      a: "Choose Saturday Next Day at checkout if you want a Saturday arrival. Saturday 2nd Day is not offered, and no calendar date is guaranteed.",
    },
    {
      q: "Can I add a message to the cake?",
      a: "A printed note can be added when checkout offers one for that product.",
    },
  ],
  related: [
    { href: "/flower-to-usa", label: "Flowers" },
    { href: "/hampers-to-usa", label: "Hampers" },
    { href: "/new-year-gifts-to-usa", label: "New Year gifts" },
    { href: "/shipping", label: "Shipping policy" },
  ],
  links: links(),
};

export const hampersPageCopy: GiftTypePageCopy = {
  path: "/hampers-to-usa",
  breadcrumb: "Hampers",
  h1: "Send Gift Hampers to USA",
  paragraphs: [
    'A hamper says "I thought about you" in a way few gifts can. It arrives packed and ready, it looks generous, and it gives a family something to share. With UsaRakhi, you can send gift hampers to USA from India or anywhere else, and we pack them in the United States and send them as domestic parcels.',
    "If you are putting together a bigger surprise, hampers go beautifully with flowers to USA and cakes to USA, and each gift keeps its own shipping charge so the total in your cart is always clear.",
  ],
  sections: [
    {
      heading: "Gourmet and Chocolate Hampers You Can Send",
      paragraphs: ["A hamper is a packed assortment, and the product page lists what is inside. The everyday range includes:"],
      items: [
        "Festive Flavors Collection and Festive Flavors & Gold, curated festive assortments.",
        "Happy Candy Box and The Ultimate Chocolate Treat, for people with a sweet tooth.",
        "Gourmet Bliss Gift Basket, a gourmet basket for families and friends.",
      ],
    },
    {
      heading: "Christmas Hampers and Holiday Gift Baskets",
      paragraphs: [
        "For the festive season, the catalog adds Christmas hampers: Merry Strawberry Chocolate Box, The Holiday Dessert Tower, The Holiday Sweet Collection, The Christmas Cozy Treats Basket and Christmas Treat Delight - 15 Pieces. You will find them gathered with other seasonal gifts under Christmas gifts to USA, and the same hampers also suit a year-end party planned from New Year gifts to USA.",
      ],
    },
    {
      heading: "Hamper Shipping and Delivery",
      paragraphs: [
        "Hamper transit is about 5 business days after the order leaves our team. Festive Flavors Collection ships for $15.84 and Festive Flavors & Gold for $15.85. Happy Candy Box, The Ultimate Chocolate Treat and Gourmet Bliss Gift Basket include free shipping, and the other hampers show their shipping charge in the cart before you pay.",
        "We do not guarantee a specific calendar date. Most orders are prepared the same business day or the next, weekends are not processing days, and a rural route or a missing apartment number can add time.",
      ],
    },
    {
      heading: "How to Choose a Hamper",
      paragraphs: [
        "Think about who is opening it. A chocolate hamper suits a friend or a child, a gourmet basket suits parents and hosts, and a festive collection suits a family gathering. Read the product page to see the items and brands packed, and check the listing if anyone has a food allergy.",
      ],
    },
    {
      heading: "Order a Gift Hamper from India",
      paragraphs: [
        "Choose a hamper, add it to the cart and enter the recipient's US address. Payment is in USD or INR, and an order placed from India is still packed in the United States and delivered inside the country.",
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
      a: "Happy Candy Box, The Ultimate Chocolate Treat and Gourmet Bliss Gift Basket include free shipping. Festive Flavors Collection and Festive Flavors & Gold have their own shipping amounts.",
    },
    {
      q: "Can I send a hamper from India to a US address?",
      a: "Yes. Enter the United States delivery address at checkout. The hamper is packed in the United States and shipped domestically.",
    },
    {
      q: "How long does a hamper take to arrive?",
      a: "Hamper transit is about 5 business days after the order leaves our team. Checkout shows the estimate for the address you enter.",
    },
    {
      q: "Are Christmas hampers available all year?",
      a: "The Christmas hampers belong to the festive season and the catalog changes, so check the page for what is currently listed.",
    },
    {
      q: "Can I send a hamper with flowers or a cake?",
      a: "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay.",
    },
    {
      q: "What if the recipient has a food allergy?",
      a: "Check the ingredients and allergen information on the product page before ordering.",
    },
  ],
  related: [
    { href: "/flower-to-usa", label: "Flowers" },
    { href: "/cakes-to-usa", label: "Cakes" },
    { href: "/christmas-gifts-to-usa", label: "Christmas gifts" },
    { href: "/new-year-gifts-to-usa", label: "New Year gifts" },
    { href: "/shipping", label: "Shipping policy" },
  ],
  links: links(),
};

export const homePageArticle = {
  h1: "Send Gifts to USA from India",
  paragraphs: [
    "Being far from the people you love should not mean missing the moments that matter. UsaRakhi helps you send gifts to USA from India or from any other country: pick a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel. There is no international customs shipment for your family or friends to clear.",
    "Whether it is a birthday, an anniversary, a festival or just a good day to say thank you, you can choose a gift online and pay in USD or INR. If you want something fresh, it only takes a few minutes to send flowers to USA and have them arrive at the recipient's door.",
  ],
  sections: [
    {
      heading: "Gifts You Can Send to the USA",
      paragraphs: [
        "The catalog changes through the year, and every product page shows exactly what gets packed. At the moment our gifts fall into three simple groups:",
      ],
      items: [
        "Flowers: everyday bouquets, bright seasonal arrangements, flowers with chocolate and Christmas arrangements.",
        "Cakes: cheesecakes, red velvet, carrot cake, tiramisu and brownie cake. If a celebration needs one, you can order cakes to USA with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
        "Hampers: gourmet baskets, chocolate boxes and festive collections that arrive packed and ready to share.",
      ],
    },
    {
      heading: "Christmas and New Year Gifts to USA",
      paragraphs: [
        "The festive season is the busiest time to send a gift overseas. Our range of Christmas gifts to USA brings together Christmas flower arrangements and holiday hampers. Order several business days before the date that matters, because carriers are at their busiest in these weeks.",
      ],
    },
    {
      heading: "How Gift Delivery in the USA Works",
      paragraphs: [
        "Every gift is packed in the United States, so it travels as a domestic parcel rather than an international shipment. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. Most orders are prepared on the same business day or the next, and weekends are not processing days. For a family to share, a gift hamper to USA is often the easiest choice, because it arrives packed and ready.",
        "The cart shows the shipping amount for each gift before you pay. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number to avoid delays. Our shipping policy explains how shipping works for each type of gift.",
      ],
    },
    {
      heading: "Order Gifts Online from India",
      paragraphs: [
        "You do not need to be in the same country as the person you are gifting. Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. The guide to ordering from India explains how checkout works for an order placed abroad. Planning a party for the end of the year? Have a look at our ideas for New Year gifts to USA.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I send gifts to the USA from India?",
      a: "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country.",
    },
    {
      q: "What gifts can I send to the USA?",
      a: "You can send flowers, cakes and gift hampers, including Christmas and New Year gifts. Open a product page to see exactly what is packed.",
    },
    {
      q: "How long does delivery in the USA take?",
      a: "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date.",
    },
    {
      q: "Will the recipient have to pay customs or import duty?",
      a: "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient.",
    },
    {
      q: "Can I pay in Indian rupees?",
      a: "Yes. You can pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe.",
    },
    {
      q: "Can I send more than one gift in the same order?",
      a: "Yes. Add flowers, a cake and a hamper to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay.",
    },
    {
      q: "How early should I order for Christmas or New Year?",
      a: "Order several business days before the date that matters. The weeks before Christmas and New Year are busy for carriers, and a winter storm or a holiday closure can move an arrival past the usual estimate.",
    },
  ],
  links: links(),
};

const emptyProductSections = {
  christmas: [
    { ...orangeCountyOccasionSection, heading: "", intro: "" },
    { id: "chocolates", heading: "", intro: "", match: isChocolateGift },
    { id: "hampers", heading: "", intro: "", match: isPantryGift },
  ],
  newYear: [
    { ...orangeCountyOccasionSection, heading: "", intro: "" },
    { id: "chocolates", heading: "", intro: "", match: isNewYearChocolateGift },
    { id: "dry-fruits", heading: "", intro: "", match: isNewYearPantryGift },
  ],
};

export const christmasPageCopy: SeasonalPageCopy = {
  path: "/christmas-gifts-to-usa",
  breadcrumb: "Christmas",
  eyebrow: "Christmas",
  h1: "Send Christmas Gifts to USA",
  lead: "Christmas flowers and holiday hampers for a United States address.",
  dateLabel: "Christmas Day",
  dateValue: "Friday, December 25, 2026",
  dateNote: "Flowers and hampers take about 5 business days. Cakes use the delivery method chosen at checkout.",
  tone: "christmas",
  focusedArticle: true,
  intro: [
    "Christmas is the season when distance feels the longest. If your family or friends are celebrating in the United States and you are not there, a gift at the door lets them know you are thinking of them. With UsaRakhi, you can send Christmas gifts to USA from India or from any other country: choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
    "This page brings together our festive range of Christmas flowers and holiday hampers. If you also want a dessert for the holiday dinner, you can add cakes to USA to the same cart, and each gift keeps its own shipping charge, which the cart adds up before you pay.",
  ],
  introLinks: links(),
  sections: [...emptyProductSections.christmas],
  bannerHeading: "",
  bannerText: "",
  stories: [
    {
      id: "christmas-flowers-guide",
      heading: "Christmas Flowers to USA",
      paragraphs: [
        "A Christmas arrangement brings colour to the holiday table. The festive flowers currently listed include:",
      ],
      bullets: [
        "Christmas Cottage Charm, a cosy seasonal arrangement for the holiday home.",
        "Crimson Christmas, in the deep reds that say Christmas at a glance.",
        "Peppermint Striped Stargazer Lilies, a striking choice for anyone who loves fragrant lilies.",
      ],
      afterBullets: [
        "Open an arrangement before you add it to the cart. The product page lists the flowers and whether a vase is included. If you want to see more bouquets, you can send Christmas flowers to USA from the same collection as our everyday arrangements.",
      ],
    },
    {
      id: "christmas-hampers-guide",
      heading: "Christmas Hampers and Holiday Gift Baskets",
      paragraphs: [
        "A hamper arrives packed and ready, and it gives the whole family something to share on Christmas morning. The festive hampers currently listed include:",
      ],
      bullets: [
        "Merry Strawberry Chocolate Box, for anyone who loves chocolate with fruit.",
        "The Holiday Dessert Tower, a generous dessert gift for a gathering.",
        "The Holiday Sweet Collection, an assortment of seasonal sweets.",
        "The Christmas Cozy Treats Basket, a comforting basket for a winter evening.",
        "Christmas Treat Delight - 15 Pieces, a box of treats that is easy to share.",
      ],
      afterBullets: [
        "The product page for each hamper lists the packed items, so check it if anyone has a food allergy. If you would like a wider choice, you can also order a Christmas gift hamper to USA from the everyday gourmet range.",
      ],
    },
    {
      id: "christmas-delivery-guide",
      heading: "How Christmas Gift Delivery in the USA Works",
      paragraphs: [
        "Every Christmas gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and flower arrangements are charged $5 each when that flower rate applies. The cart shows the shipping amount before you pay.",
        "Most orders are prepared on the same business day or the next, and weekends are not processing days. The weeks before Christmas are the busiest of the year for carriers, and a winter storm or a holiday closure can move an arrival past the usual estimate. We do not guarantee a specific calendar date, so order well ahead of December 25 and enter the full address with the apartment or unit number and a phone number.",
      ],
    },
    {
      id: "christmas-india-guide",
      heading: "Order Christmas Gifts Online from India",
      paragraphs: [
        "Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. If you are planning a year-end surprise as well, see our ideas for New Year gifts to USA.",
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions",
  faqs: [
    {
      q: "Can I send Christmas gifts to the USA from India?",
      a: "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country.",
    },
    {
      q: "What Christmas gifts can I send to the USA?",
      a: "You can send Christmas flower arrangements, holiday hampers and treat baskets, along with cakes that suit a festive meal. The catalog changes, so check the page for what is currently listed.",
    },
    {
      q: "How long does Christmas gift delivery in the USA take?",
      a: "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout. We do not guarantee a specific calendar date.",
    },
    {
      q: "When should I order so my gift arrives before Christmas?",
      a: "Order several business days before the date that matters, and earlier is better. Carriers are very busy in December, and weather or holiday closures can add time.",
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
  ],
  otherOccasion: {
    href: "/new-year-gifts-to-usa",
    label: "New Year gifts",
    text: "Cakes, gourmet hampers and bright bouquets for the year-end celebration.",
  },
};

export const newYearPageCopy: SeasonalPageCopy = {
  path: "/new-year-gifts-to-usa",
  breadcrumb: "New Year",
  eyebrow: "New Year",
  h1: "Send New Year Gifts to USA",
  lead: "Cakes, gourmet hampers and bright bouquets for a United States address.",
  dateLabel: "New Year's Day",
  dateValue: "Friday, January 1, 2027",
  dateNote: "Flowers and hampers take about 5 business days. Cakes use the delivery method chosen at checkout.",
  tone: "new-year",
  focusedArticle: true,
  intro: [
    "A new year deserves a good start, and a thoughtful gift is a lovely way to begin it. If someone you care about is celebrating in the United States, UsaRakhi lets you send New Year gifts to USA from India or from any other country. Choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
    "From a cake for the countdown party to a hamper for the family, this page collects gifts that suit the year-end celebration. If you are still shopping for the days before it, take a look at our Christmas gifts to USA.",
  ],
  introLinks: links(),
  sections: [...emptyProductSections.newYear],
  bannerHeading: "",
  bannerText: "",
  stories: [
    {
      id: "new-year-cakes-guide",
      heading: "New Year Cakes to USA",
      paragraphs: [
        "A cake is the natural centre of a party at the end of the year, and you can order New Year cakes to USA in several flavours. Popular choices include:",
      ],
      bullets: [
        "New York Cheesecake, a classic that suits a midnight toast and a family dinner alike.",
        "Tiramisu Classico Cake, for anyone who enjoys coffee-flavoured sweets.",
        "Red Velvet Chocolate Cake, a favourite for celebrations.",
        "Triple Chocolate Enrobed Brownie Cake, for serious chocolate lovers.",
      ],
      afterBullets: [
        "Cakes are the only gift where you choose the delivery method yourself: Next Day, 2nd Day or Saturday Next Day. Delivery is charged separately and the price of each method is shown at checkout.",
      ],
    },
    {
      id: "new-year-hampers-guide",
      heading: "New Year Hampers and Gift Baskets",
      paragraphs: [
        "A hamper gives a family something to share while they celebrate. Good picks for a year-end party include Festive Flavors Collection and Festive Flavors & Gold, and Happy Candy Box, The Ultimate Chocolate Treat and Gourmet Bliss Gift Basket for people with a sweet tooth. Check the product page to see the items packed, and look at the listing if anyone has a food allergy. You can see the whole range if you want to send a New Year gift hamper to USA.",
      ],
    },
    {
      id: "new-year-delivery-guide",
      heading: "How New Year Gift Delivery in the USA Works",
      paragraphs: [
        "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. Most orders are prepared on the same business day or the next, and weekends are not processing days.",
        "The days around Christmas and New Year are busy for carriers, and a winter storm or a holiday closure can move an arrival past the usual estimate. We do not guarantee a specific calendar date, so order several business days before the date that matters and enter the full address with the apartment or unit number and a phone number.",
      ],
    },
    {
      id: "new-year-india-guide",
      heading: "Order New Year Gifts Online from India",
      paragraphs: [
        "Add your gifts to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Many people add fresh blooms to a New Year order, and you can send flowers to USA in the same cart.",
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions",
  faqs: [
    {
      q: "Can I send New Year gifts to the USA from India?",
      a: "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country.",
    },
    {
      q: "What New Year gifts can I send to the USA?",
      a: "You can send cakes, gourmet and chocolate hampers, and bouquets. Open a product page to see exactly what is packed, because the catalog changes through the year.",
    },
    {
      q: "How long does New Year gift delivery in the USA take?",
      a: "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date.",
    },
    {
      q: "Can I send a cake for New Year's Eve?",
      a: "Yes. Choose a cake and pick Next Day, 2nd Day or Saturday Next Day at checkout. The arrival estimate includes packing time plus the method you select, and no calendar date is guaranteed.",
    },
    {
      q: "How early should I order New Year gifts?",
      a: "Order several business days before the date that matters. Carriers are busy around the holidays, and weather or closures can add time.",
    },
    {
      q: "Can I send a hamper with flowers or a cake?",
      a: "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay.",
    },
    {
      q: "What if the recipient has a food allergy?",
      a: "Check the ingredients and allergen information on the product page before ordering.",
    },
  ],
  otherOccasion: {
    href: "/christmas-gifts-to-usa",
    label: "Christmas gifts",
    text: "Christmas flowers and holiday hampers for December 25.",
  },
};
