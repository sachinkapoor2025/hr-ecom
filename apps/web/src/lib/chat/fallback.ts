import { site, navItems } from "@/lib/site";
import { siteUrl } from "@/lib/env";

const OFF_TOPIC_REPLY = `I'm here to help with UsaRakhi gifts — flowers, cakes, hampers, combos, shipping, and orders. What can I help you send?

Browse: [Flowers](${siteUrl}/flower-to-usa) · [Cakes](${siteUrl}/cakes-to-usa) · [Hampers](${siteUrl}/hampers-to-usa) · WhatsApp: ${site.whatsappDisplay}`;

const SITE_KEYWORDS =
  /\b(flowers?|bouquets?|cakes?|hampers?|combos?|gifts?|christmas|new year|valentine|usa|us\b|shipping|deliver(?:y|ed)?|orders?|payments?|stripe|razorpay|products?|cart|prices?|checkout|track(?:ing)?|support|usarakhi|india|messages?)\b/i;

function shopLinks(): string {
  return navItems
    .filter((item) => item.href !== "/")
    .map((item) => `- [${item.label}](${siteUrl}${item.href})`)
    .join("\n");
}

function greetingReply(): string {
  return `Welcome to UsaRakhi. I can help you choose flowers, a cake, a hamper, or a gift combo, and I can explain USA delivery and payment.\n\n${shopLinks()}\n\nWhat would you like to send?`;
}

function catalogReply(): string {
  return `UsaRakhi currently sells flowers, cakes, gift hampers, and three gift combos for United States addresses.\n\n${shopLinks()}\n\nOpen a product to see its photo, price, and what is included, then add it to the cart.`;
}

function deliveryReply(): string {
  return `Gifts ship inside the United States. Standard delivery is about 5 business days after dispatch.\n\nStandard shipping is free when the merchandise total is $15 or more. Some flowers, hampers, and cakes show their own shipping charge at checkout, before you pay.\n\nYou can order from India or anywhere else. The recipient address must be in the USA.\n\n[Shipping & Delivery](${siteUrl}/shipping)`;
}

function orderingReply(): string {
  return `To order: choose a gift, add it to the cart, and enter the recipient's US street, city, state, and ZIP at checkout. You can add a gift message there.\n\nPay with Razorpay in USD or INR (cards, UPI, netbanking) or with a USD card through Stripe. We do not store card numbers.\n\n[Shop gifts](${siteUrl}/products)`;
}

function comboReply(): string {
  return `Three combo gifts are on the site:\n- Flower & Cake\n- Cake & Hamper\n- Flower & Hamper\n\nEach combo has its own product page, photo, and price. The price is the sum of the two gifts named in that description.\n\n[Combo products](${siteUrl}/combo-to-usa)`;
}

function paymentReply(): string {
  return `Checkout accepts Razorpay for USD and INR (cards, UPI, and netbanking) and Stripe for USD cards. Prices can be shown in USD or INR. Card numbers are not stored on UsaRakhi.\n\nQuestions about a specific order? WhatsApp ${site.whatsappDisplay} or email ${site.supportEmail}.`;
}

/** Rule-based replies when OPENAI_API_KEY is not configured. */
export function fallbackChatReply(userMessage: string): string {
  const q = userMessage.trim().toLowerCase();
  if (!q || /^(hi|hello|hey|help)\b/.test(q)) return greetingReply();

  if (/rakhi|raksha|bhai dooj|diwali/.test(q)) {
    return `The header shop is flowers, cakes, hampers, seasonal gifts, and combos. I can help you choose one of those for a US address.\n\n${shopLinks()}`;
  }

  if (!SITE_KEYWORDS.test(q)) return OFF_TOPIC_REPLY;

  if (/combo|flower and cake|cake and hamper|flower and hamper/.test(q)) return comboReply();
  if (/what.*(sell|offer|product)|catalog|categor|flower|cake|hamper|christmas|valentine|new year/.test(q)) {
    return catalogReply();
  }
  if (/deliver|shipping|how long|arriv|business day|state/.test(q)) return deliveryReply();
  if (/order|checkout|cart|how do i|from india|message|address/.test(q)) return orderingReply();
  if (/pay|stripe|razorpay|upi|card|usd|inr/.test(q)) return paymentReply();
  if (/track|refund|cancel|support|email|whatsapp|contact|wrong/.test(q)) {
    return `For tracking, address changes, or a refund, message WhatsApp ${site.whatsappDisplay} or email ${site.supportEmail}.\n\n[Contact](${siteUrl}/contact) · [Shipping](${siteUrl}/shipping)`;
  }

  return `UsaRakhi sends flowers, cakes, hampers, and gift combos to US addresses.\n\n${shopLinks()}\n\n[Shipping](${siteUrl}/shipping) · WhatsApp ${site.whatsappDisplay}`;
}
