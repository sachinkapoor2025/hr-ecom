import type { Product } from "@hr-ecom/shared";
import type { SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";

export { christmasPageCopy, newYearPageCopy } from "./document-pages";

export const valentinePageCopy: SeasonalPageCopy = {
  path: "/valentines-day-gifts-to-usa",
  breadcrumb: "Valentine's Day",
  eyebrow: "Valentine's Day",
  h1: "Send Valentine's Day Gifts to USA",
  lead: "Valentine's flowers, cakes, and gourmet hampers for a United States address.",
  dateLabel: "Valentine's Day",
  dateValue: "Sunday, February 14, 2027",
  dateNote: "Flowers and hampers take about 5 business days. Cakes use the delivery method chosen at checkout.",
  tone: "valentine",
  focusedArticle: true,
  intro: [
    "Valentine's Day is the day distance feels personal. If your partner, spouse, or a close friend is celebrating in the United States and you are not there, a gift at the door says you planned the day with them. With UsaRakhi, you can send Valentine's Day gifts to USA from India or from any other country: choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
    "This page brings together romantic flowers, chocolate and gourmet hampers, and celebration cakes. If you also want a dessert with the bouquet, you can add cakes to USA to the same cart, and each gift keeps its own shipping charge, which the cart adds up before you pay. The week of February 7 through February 13 has its own pages for Rose Day, Propose Day, Chocolate Day, Teddy Day, Promise Day, Hug Day, and Kiss Day.",
  ],
  introLinks: [
    { phrase: "cakes to USA", href: "/cakes-to-usa" },
    { phrase: "flowers", href: "/flower-to-usa" },
    { phrase: "hampers", href: "/hampers-to-usa" },
    { phrase: "cakes", href: "/cakes-to-usa" },
  ],
  sections: [
    {
      id: "flowers",
      heading: "Valentine's flowers and bouquets",
      intro:
        "Flower arrangements for a partner or spouse. Open a card to see the flowers and whether a vase is included. Shipping is $5 per arrangement when that flower rate applies.",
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
        "Cheesecake, red velvet, tiramisu, and chocolate cake. On the cake's product page, choose next-business-day, second-business-day, or Saturday delivery. That charge is separate from flowers and hampers.",
      match: (product: Product) => product.categorySlug === "orange-county-cakes",
    },
  ],
  bannerHeading: "",
  bannerText: "",
  stories: [
    {
      id: "valentine-flowers-guide",
      heading: "Valentine's Flowers to USA",
      paragraphs: [
        "A bouquet is the classic Valentine's gift, and it stays in the room after the evening ends. Romantic flowers currently listed include:",
      ],
      bullets: [
        "Sweet Moments Bouquet, a soft arrangement for a partner or spouse.",
        "Blush & Bloom Bouquet and Pink Love Bouquet, for anyone who wants pink at the centre of the day.",
        "Love in Full Bloom, a fuller bouquet when the occasion calls for more.",
        "Love Bloom & Chocolate, when you want flowers and chocolate in one gift.",
      ],
      afterBullets: [
        "Open an arrangement before you add it to the cart. The product page lists the flowers and whether a vase is included. Luxury Bloom Vase Hamper (Artificial flower) is an artificial arrangement. If you want a wider choice, you can send flowers to USA from the everyday collection as well.",
      ],
    },
    {
      id: "valentine-hampers-guide",
      heading: "Valentine's Hampers, Chocolate, and Cakes",
      paragraphs: [
        "A hamper gives them something to open and share. Good Valentine's picks include Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket, which ship free, along with the other gourmet hampers on this page. Check the product page if anyone has a food allergy.",
        "A cake marks the evening itself. Popular choices include New York Cheesecake, Red Velvet Chocolate Cake, Tiramisu Classico Cake, and Triple Chocolate Enrobed Brownie Cake. On the cake's product page, choose next-business-day delivery, second-business-day delivery, or Saturday delivery, then pick a date. Delivery is charged separately and the price of each method is shown with the calendar.",
        "There is no plush teddy in this catalog. Teddy Day still uses the flowers, hampers, and cakes on this site.",
      ],
    },
    {
      id: "valentine-delivery-guide",
      heading: "How Valentine's Gift Delivery in the USA Works",
      paragraphs: [
        "Every Valentine's gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and flower arrangements are charged $5 each when that flower rate applies. The cart shows the shipping amount before you pay.",
        "Most orders are prepared on the same business day or the next, and weekends are not processing days. Valentine's Day 2027 is Sunday, February 14. We do not guarantee a specific calendar date, so order well ahead of that Sunday and enter the full address with the apartment or unit number and a phone number.",
      ],
    },
    {
      id: "valentine-india-guide",
      heading: "Order Valentine's Gifts Online from India",
      paragraphs: [
        "Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. If you are still shopping the winter holidays, see our Christmas gifts to USA as well.",
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions",
  faqs: [
    {
      q: "Can I send Valentine's Day gifts to the USA from India?",
      a: "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country.",
    },
    {
      q: "What Valentine's gifts can I send to the USA?",
      a: "You can send flower arrangements, gourmet and chocolate hampers, and celebration cakes. There is no plush teddy. The catalog changes, so check the page for what is currently listed.",
    },
    {
      q: "How long does Valentine's gift delivery in the USA take?",
      a: "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout. We do not guarantee a specific calendar date.",
    },
    {
      q: "When should I order so my gift arrives before February 14?",
      a: "Valentine's Day 2027 is Sunday, February 14. Order several business days before the date that matters. Weekends are not processing days, and a busy carrier week can add time.",
    },
    {
      q: "How much does it cost to ship Valentine's gifts?",
      a: "Flower arrangements are charged $5 each when that flower rate applies. Happy Candy Box, The Ultimate Chocolate Treat, and Gourmet Bliss Gift Basket ship free. Other hampers show their own shipping amount. Cake delivery is charged separately at checkout.",
    },
    {
      q: "Can I send Valentine's flowers together with a hamper or a cake?",
      a: "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay.",
    },
    {
      q: "Will the recipient have to pay customs or import duty?",
      a: "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient.",
    },
  ],
  otherOccasion: {
    href: "/christmas-gifts-to-usa",
    label: "Christmas gifts",
    text: "Christmas flowers and holiday hampers for December 25.",
  },
};
