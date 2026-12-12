import type { Product } from "@hr-ecom/shared";
import type { SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import { sheetArticle } from "@/lib/content/sheet-articles";

export { christmasPageCopy, newYearPageCopy } from "./document-pages";

const article = sheetArticle("/valentines-day-gifts-to-usa");

export const valentinePageCopy: SeasonalPageCopy = {
  path: article.path,
  breadcrumb: "Valentine's Day",
  eyebrow: "Valentine's Day",
  h1: article.h1,
  lead: "Valentine's flowers, cakes, and gourmet hampers for a United States address.",
  dateLabel: "Valentine's Day",
  dateValue: "Sunday, February 14, 2027",
  dateNote: "Flowers and hampers take about 5 business days. Cakes use the delivery method chosen at checkout.",
  tone: "valentine",
  focusedArticle: true,
  intro: [...article.paragraphs],
  introLinks: article.links.map((link) => ({ ...link })),
  sections: [
    {
      id: "flowers",
      heading: "",
      intro: "",
      match: (product: Product) => product.categorySlug === "orange-county-flowers",
    },
    {
      id: "hampers",
      heading: "",
      intro: "",
      match: (product: Product) => product.categorySlug === "orange-county-hampers",
    },
    {
      id: "cakes",
      heading: "",
      intro: "",
      match: (product: Product) => product.categorySlug === "orange-county-cakes",
    },
  ],
  bannerHeading: "",
  bannerText: "",
  stories: article.sections.map((section, index) => ({
    id: `valentine-${index}`,
    heading: section.heading,
    paragraphs: [...section.paragraphs],
    ...(section.items.length > 0 ? { bullets: [...section.items] } : {}),
    ...(section.afterItems.length > 0 ? { afterBullets: [...section.afterItems] } : {}),
  })),
  faqHeading: "Frequently Asked Questions",
  faqs: article.faqs.map((faq) => ({ ...faq })),
  otherOccasion: {
    href: "/christmas-gifts-to-usa",
    label: "Christmas gifts",
    text: "Christmas flowers and holiday hampers.",
  },
};
