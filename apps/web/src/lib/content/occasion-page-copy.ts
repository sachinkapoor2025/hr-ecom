import type { Product } from "@hr-ecom/shared";
import type { SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import { categoryHref } from "@/lib/category-urls";
import {
  isChocolateGift,
  isNewYearChocolateGift,
  isNewYearPantryGift,
  isPantryGift,
} from "@/lib/seasonal-gifts";
import { orangeCountyOccasionSection } from "@/lib/orange-county-occasion";

export const christmasPageCopy: SeasonalPageCopy = {
  path: "/christmas",
  breadcrumb: "Christmas",
  eyebrow: "Christmas 2026",
  h1: "Christmas Gifts to USA",
  lead:
    "Send Christmas gifts to USA from India or anywhere in the world. UsaRakhi delivers in-stock chocolates, dry fruits, sweets, and gift hampers from within the United States.",
  dateLabel: "Christmas Day 2026",
  dateValue: "Friday, December 25",
  dateNote: "Order by mid-December — standard delivery is 5 business days",
  tone: "christmas",
  intro: [
    "Send Christmas flowers, cakes, gourmet hampers, chocolates, and dry fruits to family or friends in the United States. UsaRakhi packs the order in the US, so you can order from India or anywhere else and still deliver inside America.",
    "Explore chocolate combos, dry fruit combos, sweet combos, and gift hampers for your loved ones across the United States. Whether you want to surprise your parents, send Christmas wishes to your siblings, or make your partner feel special, every box on this page is in stock for domestic USA delivery. Names, photos, and prices match the product pages.",
    "Celebrate Christmas 2026 by sharing happiness and making your loved ones feel closer, no matter how far away they are. Christmas Day is Friday, December 25. Use Add to cart, then check out and pay in USD or INR. The New Year page lists celebration boxes from this same catalog.",
  ],
  introLinks: [
    { phrase: "chocolate combos", href: categoryHref("chocolate-combos") },
    { phrase: "dry fruit combos", href: categoryHref("dry-fruit-combos") },
    { phrase: "sweet combos", href: categoryHref("sweet-combos") },
    { phrase: "gift hampers", href: categoryHref("dry-fruit-combos") },
    { phrase: "New Year page", href: "/new-year" },
  ],
  sections: [
    {
      ...orangeCountyOccasionSection,
      heading: "Christmas flowers, cakes, and hampers",
      intro:
        "Flower arrangements, celebration cakes, and gourmet hampers for a US Christmas delivery. The price on each card is the current price, and the shipping charge is listed on the product.",
    },
    {
      id: "chocolates",
      heading: "Christmas chocolates",
      intro:
        "Spread sweetness this Christmas with chocolate boxes that are in stock now, including Ferrero Rocher, M&M’s, and Skittles. A chocolate box is a welcome present for children, friends, siblings, and partners.",
      match: isChocolateGift,
    },
    {
      id: "hampers",
      heading: "Dry fruits, sweets, and gift hampers",
      intro:
        "Almonds, pistachios, mixed nuts, sweet boxes, and festive hampers from the current catalog. Gift hampers are the choice when you want more than one treat in the box. Each card links to the product page, where the included items are listed.",
      match: isPantryGift,
    },
  ],
  bannerHeading: "A real box, ready to ship",
  bannerText:
    "This Christmas gift is in the catalog today. Add it to your cart or buy it now — checkout, currency, and payment stay the same as every other UsaRakhi order.",
  stories: [
    {
      id: "send-online",
      heading: "Send Christmas Gifts to USA Online",
      paragraphs: [
        "Christmas is all about sharing happiness and making beautiful memories. If your family and friends are celebrating Christmas in the United States while you are in another country, you can still become a part of their celebrations with thoughtful gifts.",
        "At UsaRakhi, explore chocolates, dry fruits, sweets, and festive gift hampers, and choose something meaningful for everyone on your list.",
        "When you send Christmas gifts to USA, you can surprise your loved ones and remind them that distance cannot reduce the warmth of your relationship. The order is packed in the United States and shipped to the address you enter. Standard delivery is 5 business days with free shipping.",
      ],
    },
    {
      id: "gift-ideas",
      heading: "Best Christmas Gift Ideas for Your Loved Ones in USA",
      paragraphs: [
        "Looking for the perfect Christmas surprise? These gift ideas are the boxes UsaRakhi can ship to family and friends in the United States. Open a product to see the photo and the exact contents.",
      ],
      points: [
        {
          title: "Christmas chocolates",
          text: "Spread sweetness this Christmas with chocolate gifts. Chocolate boxes and assorted treats make wonderful presents for children, friends, siblings, and partners. The chocolate section above lists what is available to order today.",
        },
        {
          title: "Christmas gift hampers",
          text: "Gift hampers are perfect when you want to surprise someone with more than one present. Explore thoughtful combinations of chocolates, sweet treats, dry fruits, and other festive goodies. The product title is what we pack.",
        },
        {
          title: "Dry fruits and sweets",
          text: "Almonds, pistachios, mixed nuts, and sweet boxes are easy to share around a Christmas table. Weights and piece counts are only what that listing states.",
        },
      ],
    },
    {
      id: "for-family",
      heading: "Christmas Gifts for Everyone in Your Family",
      paragraphs: [
        "Christmas is a celebration for everyone. Whether you are shopping for your parents, partner, siblings, or friends, choose a gift that reflects your relationship and make them smile.",
      ],
      points: [
        {
          title: "Christmas gifts for parents in USA",
          text: "Make your parents feel loved and appreciated. Chocolates, dry fruit boxes, and festive gift hampers are lovely choices to express your gratitude.",
        },
        {
          title: "Christmas gifts for husband",
          text: "Surprise your husband with something meaningful this Christmas. Choose chocolates or a festive hamper to make the celebration more special.",
        },
        {
          title: "Christmas gifts for wife",
          text: "Make your wife smile with chocolates, a sweet box, or a festive hamper, and choose the listing whose included list matches what she likes.",
        },
        {
          title: "Christmas gifts for boyfriend and girlfriend",
          text: "Christmas is a perfect occasion to celebrate your relationship. Send chocolates or a hamper to remind your partner how special they are.",
        },
        {
          title: "Christmas gifts for friends",
          text: "Celebrate friendship with cheerful Christmas surprises. Send chocolate boxes or festive hampers to your friends and make their holiday season brighter.",
        },
        {
          title: "Christmas gifts for brother and sister",
          text: "Make your siblings feel special with chocolates, festive hampers, and sweet boxes that are in stock on this page.",
        },
      ],
    },
    {
      id: "from-anywhere",
      heading: "Send Christmas Gifts to USA from Anywhere with UsaRakhi",
      paragraphs: [
        "Being away from your loved ones during Christmas can feel difficult, especially when everyone is celebrating together. You can still become a part of their celebrations by sending a gift to a United States address.",
        "Whether you are in India or another part of the world, UsaRakhi makes it convenient to order chocolates, dry fruits, sweets, and gift hampers for family and friends living in the United States. Checkout accepts Razorpay in USD and INR, including UPI, and Stripe for USD cards.",
        "Celebrate Christmas 2026 by spreading love, happiness, and festive cheer across the miles. Standard delivery is 5 business days with free shipping.",
      ],
    },
    {
      id: "why-usarakhi",
      heading: "Why Choose UsaRakhi for Christmas Gift Delivery in USA?",
      paragraphs: [],
      points: [
        {
          title: "Thoughtful gift collection",
          text: "Explore chocolates, dry fruits, sweets, and festive hampers that are in stock for Christmas delivery inside the United States.",
        },
        {
          title: "Convenient online ordering",
          text: "Select your preferred gift and place your order online. Add to cart keeps browsing until you check out.",
        },
        {
          title: "Surprise your loved ones",
          text: "Send meaningful presents to family and friends living across the United States while you order from India or abroad.",
        },
        {
          title: "Multiple gifting choices",
          text: "Find Christmas gifts for parents, siblings, friends, and partners from this same catalog.",
        },
        {
          title: "Celebrate from anywhere",
          text: "Share your Christmas wishes even when you cannot celebrate together. Standard delivery is 5 business days with free shipping. Order by mid-December for a clearer window before December 25.",
        },
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions About Christmas Gifts to USA",
  faqs: [
    {
      q: "Can I send Christmas gifts to USA from India?",
      a: "Yes. Order on this page, pay in INR with Razorpay (including UPI) or in USD, and enter a United States address. The gift ships from within the United States. Standard delivery is 5 business days with free shipping.",
    },
    {
      q: "What are the best Christmas gifts to send to USA?",
      a: "Chocolate boxes, dry fruit and nut boxes, sweet boxes, and festive hampers that are in stock on this page. Open a product to see the photo and the exact contents. Sold-out items are left off.",
    },
    {
      q: "Can I send Christmas chocolates to USA online?",
      a: "Yes. The chocolate section lists in-stock boxes, including Ferrero Rocher, M&M’s, and Skittles. Delivery is domestic USA shipping.",
    },
    {
      q: "What Christmas gift hampers can I order?",
      a: "Dry fruit boxes, mixed nuts, sweet boxes, and festive hampers currently in stock. Each product page lists what is packed inside. A box does not include extra sweets or chocolates unless that listing says so.",
    },
    {
      q: "What are some affordable Christmas gift ideas?",
      a: "Smaller chocolate boxes and the smaller dry-fruit boxes on this page. The price on each card is the current price, and it follows the USD or INR currency switcher.",
    },
    {
      q: "Can I send Christmas gifts to my family in different US cities?",
      a: "Yes. Orders ship domestically to US addresses, including California, New York, Texas, Florida, and New Jersey. Place a separate order for each address.",
    },
    {
      q: "How can I surprise someone in USA on Christmas?",
      a: "Choose an in-stock gift and use Add to cart. Open the cart when you want more than one gift or you are ready to check out. Christmas Day 2026 is Friday, December 25. Ordering by mid-December leaves a clearer window. Carrier schedules around the holiday can still add a day, and we do not promise a guaranteed arrival date.",
    },
  ],
  otherOccasion: {
    href: "/new-year",
    label: "Shop New Year gifts",
    text: "Chocolate boxes, dry fruits, and festive hampers from the same catalog, chosen for New Year’s Day on January 1, 2027.",
  },
};

export const newYearPageCopy: SeasonalPageCopy = {
  path: "/new-year",
  breadcrumb: "New Year",
  eyebrow: "New Year 2027",
  h1: "New Year Gifts to USA",
  lead:
    "Send New Year gifts to USA from anywhere and welcome 2027 with chocolates, dry fruits, sweets, and gift hampers. Every product on this page is in stock and ships from within the United States.",
  dateLabel: "New Year’s Day",
  dateValue: "Friday, January 1, 2027",
  dateNote: "Order in December — standard delivery is 5 business days",
  tone: "new-year",
  intro: [
    "Send New Year flowers, cakes, gourmet hampers, chocolates, and dry fruits to a United States address for January 1, 2027. The order ships from within the United States, so relatives in India or anywhere else can place it.",
    "Explore chocolate combos, dry fruit combos, and sweet combos for your loved ones across the United States. Whether you want to surprise your parents, send warm wishes to your siblings, or make your partner feel special, product names stay as they are in the shop, and each page lists what is packed inside.",
    "Make the beginning of 2027 unforgettable with gifts delivered to your loved ones in the USA. New Year’s Day is Friday, January 1, 2027. Add to cart uses the same checkout as the rest of UsaRakhi. If you need a box before the year turns, the Christmas page lists gifts for December 25.",
  ],
  introLinks: [
    { phrase: "chocolate combos", href: categoryHref("chocolate-combos") },
    { phrase: "dry fruit combos", href: categoryHref("dry-fruit-combos") },
    { phrase: "sweet combos", href: categoryHref("sweet-combos") },
    { phrase: "Christmas page", href: "/christmas" },
  ],
  sections: [
    {
      ...orangeCountyOccasionSection,
      heading: "New Year flowers, cakes, and hampers",
      intro:
        "Flower arrangements, celebration cakes, and gourmet hampers for a US New Year delivery. The price on each card is the current price, and the shipping charge is listed on the product.",
    },
    {
      id: "chocolates",
      heading: "New Year chocolates",
      intro:
        "Chocolates are a timeless way to spread happiness. In-stock boxes include Ferrero Rocher, M&M’s, and Skittles, ready as a host gift or a parcel for someone you cannot toast in person.",
      match: isNewYearChocolateGift,
    },
    {
      id: "dry-fruits",
      heading: "Dry fruits and sweets for a fresh start",
      intro:
        "Almonds, pistachios, mixed nuts, and sweet boxes from the current catalog. A dry fruit box is a familiar way to wish someone a prosperous 2027.",
      match: isNewYearPantryGift,
    },
  ],
  bannerHeading: "Send a box before the year turns",
  bannerText:
    "The featured New Year gift is in stock now. Add to cart, then check out with Razorpay for USD and INR or Stripe for USD cards.",
  stories: [
    {
      id: "send-online",
      heading: "Send Beautiful New Year Gifts to USA Online",
      paragraphs: [
        "Distance should never stop you from celebrating special moments with your family and friends. With convenient online gifting, you can surprise your loved ones in the United States without travelling miles.",
        "At UsaRakhi, explore chocolates, dry fruits, sweets, and thoughtful gift hampers, and choose something that matches the recipient.",
        "When you send New Year gifts to USA, you can make your wishes more meaningful with a surprise delivered to their doorstep. Standard delivery is 5 business days with free shipping.",
      ],
    },
    {
      id: "gift-ideas",
      heading: "Best New Year Gift Ideas for Your Loved Ones in USA",
      paragraphs: [
        "Finding the right present is a wonderful way to express your feelings. Whether you are looking for something cheerful or thoughtful, these are the New Year gifts UsaRakhi can ship to a United States address.",
      ],
      points: [
        {
          title: "New Year chocolates",
          text: "Chocolates are a timeless way to spread happiness. Surprise your loved ones with chocolate boxes and sweet treats that suit friends, siblings, partners, and family. The chocolate section lists what is in stock today.",
        },
        {
          title: "New Year gift hampers",
          text: "Make your wishes extra special with thoughtfully arranged gift hampers. From chocolates and sweet treats to dry fruits and other festive surprises, a hamper offers something for everyone. We ship the contents named on that product.",
        },
        {
          title: "Dry fruits and sweets",
          text: "Nuts and mithai are a familiar way to wish someone a prosperous year. Almonds, pistachios, mixed nuts, and sweet boxes are pulled from the live catalog.",
        },
      ],
    },
    {
      id: "for-family",
      heading: "New Year Gifts for Everyone in Your Family",
      paragraphs: [
        "Every relationship deserves a special surprise. Choose thoughtful presents according to the people you want to celebrate with.",
      ],
      points: [
        {
          title: "New Year gifts for parents in USA",
          text: "Show your appreciation and love with chocolates, a dry fruit box, or a gift hamper so your parents can open something from you on January 1.",
        },
        {
          title: "New Year gifts for husband",
          text: "Surprise your husband with a meaningful gift. Choose chocolates or a hamper to welcome the New Year together, even when you are apart.",
        },
        {
          title: "New Year gifts for wife",
          text: "Make your wife smile with chocolates, a sweet box, or a festive hamper. Read the included list before you add it to the cart.",
        },
        {
          title: "New Year gifts for boyfriend and girlfriend",
          text: "Celebrate your relationship with chocolates or a hamper, and remind your partner how much they mean to you. Add to cart, then check out with that gift.",
        },
        {
          title: "New Year gifts for friends",
          text: "Friendship makes every celebration more special. Surprise your friends with chocolate boxes or cheerful gift hampers to welcome 2027.",
        },
        {
          title: "New Year gifts for brother and sister",
          text: "Make your siblings feel special with chocolates, sweet boxes, and dry fruit hampers that are in stock on this page.",
        },
      ],
    },
    {
      id: "from-anywhere",
      heading: "Send New Year Gifts to USA from Anywhere with UsaRakhi",
      paragraphs: [
        "Living far away from your loved ones does not mean missing out on their celebrations. Whether you are in India or another part of the world, you can share your New Year wishes with family and friends living in the United States.",
        "UsaRakhi makes it convenient to order chocolates, dry fruits, sweets, and gift hampers. Checkout is Razorpay for USD and INR, including UPI, and Stripe for USD cards. The hamper ships from within the United States.",
        "Celebrate the arrival of 2027 by sending happiness across the miles. Order in December so the parcel is not squeezed against Christmas and New Year carrier holidays.",
      ],
    },
    {
      id: "why-usarakhi",
      heading: "Why Choose UsaRakhi for New Year Gift Delivery in USA?",
      paragraphs: [],
      points: [
        {
          title: "Thoughtful gift collection",
          text: "Explore chocolates, dry fruits, sweets, festive hampers, and pooja sets that currently have inventory for New Year celebrations.",
        },
        {
          title: "Convenient online ordering",
          text: "Select your preferred gift and place your order online from home. Add to cart keeps browsing until you check out.",
        },
        {
          title: "Surprise your loved ones",
          text: "Send meaningful presents to family and friends living across the United States while you order from anywhere.",
        },
        {
          title: "Multiple gifting choices",
          text: "Find gifts for parents, siblings, friends, and partners. The same catalog covers a hamper, chocolates, or a sweet or nut box.",
        },
        {
          title: "Celebrate from anywhere",
          text: "Share your love and New Year wishes even when you cannot celebrate together. Standard USA delivery is 5 business days with free shipping.",
        },
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions About New Year Gifts to USA",
  faqs: [
    {
      q: "Can I send New Year gifts to USA from anywhere?",
      a: "Yes. Order on this page from India or abroad, pay in INR with Razorpay (including UPI) or in USD, and enter a United States address. The gift ships from within the United States.",
    },
    {
      q: "What are the best New Year gifts to send to the USA?",
      a: "Chocolate gift boxes, dry fruit and nut boxes, sweet boxes, and festive hampers or pooja sets that are in stock on this page. Read the included list, then choose the box the recipient will open.",
    },
    {
      q: "Can I send New Year chocolates to USA online?",
      a: "Yes. The chocolate section lists in-stock boxes, including Ferrero Rocher, M&M’s, and Skittles. Delivery is domestic USA shipping for the address you enter.",
    },
    {
      q: "What New Year gift hampers can I order?",
      a: "Chocolate boxes, sweet boxes, and dry fruit boxes that currently have inventory on this page. Open a product to see the photo and the exact contents. Sold-out items are left off.",
    },
    {
      q: "What are some affordable New Year gift ideas?",
      a: "Smaller chocolate boxes and the smaller dry-fruit boxes on this page. The price on each card is the current price in the currency you have selected.",
    },
    {
      q: "How can I surprise my family in USA on New Year?",
      a: "Order an in-stock chocolate, dry fruit, sweet box, or hamper and use Add to cart. New Year’s Day is Friday, January 1, 2027. Order in mid-December so the parcel is not left against Christmas and New Year carrier holidays. We do not guarantee a specific arrival date.",
    },
    {
      q: "Can I send New Year gifts to different cities in the USA?",
      a: "Yes. Gift boxes ship domestically to US addresses, including California, New York, Texas, Florida, and New Jersey. Use a separate order for each delivery address.",
    },
  ],
  otherOccasion: {
    href: "/christmas",
    label: "Shop Christmas gifts",
    text: "Chocolates, dry fruits, sweets, and gift hampers for Christmas Day on Friday, December 25, 2026.",
  },
};

export const valentinePageCopy: SeasonalPageCopy = {
  path: "/valentines-day",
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
    { phrase: "flower arrangements", href: "/valentines-day#flowers" },
    { phrase: "gourmet hampers", href: "/valentines-day#hampers" },
    { phrase: "cakes", href: "/valentines-day#cakes" },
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
    href: "/christmas",
    label: "Shop Christmas gifts",
    text: "Flowers, hampers, cakes, chocolates, and festive boxes for Christmas Day.",
  },
};
