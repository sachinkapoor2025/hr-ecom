import type { SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import type { GiftTypePageCopy, GiftTypeSection } from "@/lib/content/gift-type-pages";
import { sheetArticle, type SheetArticle, type SheetSection } from "@/lib/content/sheet-articles";
import { orangeCountyOccasionSection } from "@/lib/orange-county-occasion";
import {
  isChocolateGift,
  isNewYearChocolateGift,
  isNewYearPantryGift,
  isPantryGift,
} from "@/lib/seasonal-gifts";

function giftSection(section: SheetSection): GiftTypeSection {
  return {
    heading: section.heading,
    paragraphs: [...section.paragraphs],
    ...(section.items.length > 0 ? { items: [...section.items] } : {}),
    ...(section.afterItems.length > 0 ? { afterItems: [...section.afterItems] } : {}),
  };
}

function giftCopy(path: string, breadcrumb: string): GiftTypePageCopy {
  const article = sheetArticle(path);
  return {
    path,
    breadcrumb,
    h1: article.h1,
    paragraphs: [...article.paragraphs],
    sections: article.sections.map(giftSection),
    faqs: article.faqs.map((faq) => ({ ...faq })),
    related: [],
    links: article.links.map((link) => ({ ...link })),
  };
}

export const flowersPageCopy = giftCopy("/flower-to-usa", "Flowers");
export const cakesPageCopy = giftCopy("/cakes-to-usa", "Cakes");
export const hampersPageCopy = giftCopy("/hampers-to-usa", "Hampers");

export const homePageArticle = (() => {
  const article = sheetArticle("/");
  return {
    h1: article.h1,
    paragraphs: [...article.paragraphs],
    sections: article.sections.map(giftSection),
    faqs: article.faqs.map((faq) => ({ ...faq })),
    links: article.links.map((link) => ({ ...link })),
  };
})();

function story(path: string, section: SheetSection, index: number) {
  return {
    id: `${path.replace(/\//g, "") || "home"}-${index}`,
    heading: section.heading,
    paragraphs: [...section.paragraphs],
    ...(section.items.length > 0 ? { bullets: [...section.items] } : {}),
    ...(section.afterItems.length > 0 ? { afterBullets: [...section.afterItems] } : {}),
  };
}

function seasonalCopy(
  article: SheetArticle,
  extras: Pick<SeasonalPageCopy, "breadcrumb" | "eyebrow" | "lead" | "dateLabel" | "dateValue" | "dateNote" | "tone" | "sections" | "otherOccasion">
): SeasonalPageCopy {
  return {
    path: article.path,
    h1: article.h1,
    focusedArticle: true,
    intro: [...article.paragraphs],
    introLinks: article.links.map((link) => ({ ...link })),
    bannerHeading: "",
    bannerText: "",
    stories: article.sections.map((section, index) => story(article.path, section, index)),
    faqHeading: "Frequently Asked Questions",
    faqs: article.faqs.map((faq) => ({ ...faq })),
    ...extras,
  };
}

const hiddenProducts = {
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

export const christmasPageCopy: SeasonalPageCopy = seasonalCopy(sheetArticle("/christmas-gifts-to-usa"), {
  breadcrumb: "Christmas",
  eyebrow: "Christmas",
  lead: "Christmas flowers and holiday hampers for a United States address.",
  dateLabel: "Christmas Day",
  dateValue: "Friday, December 25, 2026",
  dateNote: "Flowers and hampers take about 5 business days. Cakes use the delivery method chosen at checkout.",
  tone: "christmas",
  sections: hiddenProducts.christmas,
  otherOccasion: {
    href: "/new-year-gifts-to-usa",
    label: "New Year gifts",
    text: "Cakes, gourmet hampers and bright bouquets for the year-end celebration.",
  },
});

export const newYearPageCopy: SeasonalPageCopy = seasonalCopy(sheetArticle("/new-year-gifts-to-usa"), {
  breadcrumb: "New Year",
  eyebrow: "New Year",
  lead: "Cakes, gourmet hampers and bright bouquets for a United States address.",
  dateLabel: "New Year's Day",
  dateValue: "Friday, January 1, 2027",
  dateNote: "Flowers and hampers take about 5 business days. Cakes use the delivery method chosen at checkout.",
  tone: "new-year",
  sections: hiddenProducts.newYear,
  otherOccasion: {
    href: "/christmas-gifts-to-usa",
    label: "Christmas gifts",
    text: "Christmas flowers and holiday hampers.",
  },
});
