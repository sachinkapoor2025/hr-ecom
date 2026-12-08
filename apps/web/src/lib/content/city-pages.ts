/** SEO copy for USA city and state Christmas gift landing pages. */

import { CHRISTMAS_CATEGORY_LINKS } from "@/lib/content/location-christmas";

export interface CityPageContent {
  slug: string;
  label: string;
  region: "state" | "city";
  state?: string;
  headline: string;
  metaExtra: string;
  intro: string[];
  delivery: { heading: string; paragraphs: string[] };
  areas: { heading: string; items: string[] };
  whyUs: { heading: string; bullets: string[] };
  howTo: { heading: string; steps: string[] };
  faqs: { q: string; a: string }[];
  relatedCategories: { label: string; href: string; text: string }[];
}

const sharedCategories = CHRISTMAS_CATEGORY_LINKS.map((link) => ({
  label: link.label,
  href: link.href,
  text: link.text,
}));

function stateContent(
  slug: string,
  label: string,
  areas: string[],
  extraIntro?: string
): CityPageContent {
  return {
    slug,
    label,
    region: "state",
    headline: `Send Christmas Gifts to ${label}, USA`,
    metaExtra: `Send Christmas gifts to ${label} from India or anywhere. Christmas flowers, cakes, and hampers are packed in the USA and delivered in about 5 business days.`,
    intro: [
      `Send Christmas gifts to ${label} from India or anywhere else. UsaRakhi packs flowers, cakes, and hampers in the United States and ships them to homes across ${label} as domestic parcels.`,
      `Christmas flowers, Christmas cakes, and Christmas hampers are the gifts on this page. ${extraIntro ?? ""}`.trim(),
    ],
    delivery: {
      heading: `Christmas Gift Delivery Across ${label}`,
      paragraphs: [
        `UsaRakhi ships to homes, apartments, and offices across ${label}. Flowers and hampers take about 5 business days after dispatch. Cakes use the delivery method you choose at checkout.`,
        `Enter the full address and a phone number. Christmas Day 2026 is Friday, December 25, so order several business days before the date that matters.`,
      ],
    },
    areas: {
      heading: `Popular ${label} Areas We Serve`,
      items: areas,
    },
    whyUs: {
      heading: `Why Families Choose UsaRakhi for ${label} Delivery`,
      bullets: [
        "Domestic USA shipping, so Christmas gifts skip international customs",
        "Christmas flowers, Christmas cakes, and Christmas hampers",
        "Pay in USD or INR from anywhere",
        "WhatsApp and email support for order help",
        "Gifts that are listed on the website, and no invented products",
      ],
    },
    howTo: {
      heading: `How to Send Christmas Gifts to ${label}`,
      steps: [
        "Browse the Christmas flowers, cakes, and hampers above.",
        "Add your choice to the cart and enter the full US address in " + label + " at checkout.",
        "Pay securely in USD or INR.",
        "We pack and ship within the USA. Flowers and hampers take about 5 business days.",
        "Your family opens a Christmas gift at a " + label + " address.",
      ],
    },
    faqs: [
      {
        q: `How long does Christmas delivery take in ${label}?`,
        a: `Christmas flowers and hampers reach ${label} in about 5 business days after dispatch. Cakes use the delivery method chosen at checkout. Christmas Day 2026 is Friday, December 25.`,
      },
      {
        q: `Can I send Christmas gifts to ${label} from India?`,
        a: `Yes. Enter the ${label} shipping address at checkout. The gift is packed in the United States and delivered inside the country.`,
      },
      {
        q: `Do you deliver Christmas gifts across ${label}?`,
        a: `Yes. We deliver to cities and ZIP codes in ${label} as part of USA delivery.`,
      },
      {
        q: `What Christmas gifts can I send?`,
        a: "Christmas flowers, Christmas cakes, and Christmas hampers that are listed on this page. Each product page states what is packed.",
      },
    ],
    relatedCategories: [...sharedCategories],
  };
}

const cityPages: CityPageContent[] = [
  stateContent("california", "California", [
    "Los Angeles",
    "San Francisco Bay Area",
    "San Diego",
    "San Jose",
    "Sacramento",
    "Fresno",
    "Irvine",
    "Oakland",
    "Long Beach",
    "Silicon Valley",
  ], "California addresses, from Los Angeles and the Bay Area to San Diego, use the same Christmas flowers, cakes, and holiday hampers as the rest of the USA."),
  stateContent("new-york", "New York", [
    "New York City (Manhattan, Brooklyn, Queens)",
    "Buffalo",
    "Rochester",
    "Albany",
    "Syracuse",
    "Yonkers",
    "Long Island",
    "Westchester",
  ], "From NYC boroughs to upstate communities, we deliver gifts across New York State."),
  stateContent("texas", "Texas", [
    "Houston",
    "Dallas",
    "Austin",
    "San Antonio",
    "Fort Worth",
    "Plano",
    "Irving",
    "Arlington",
  ], "Families across Texas send Christmas flowers, cakes, and hampers to Houston, Dallas, Austin, and beyond."),
  stateContent("florida", "Florida", [
    "Miami",
    "Orlando",
    "Tampa",
    "Jacksonville",
    "Fort Lauderdale",
    "West Palm Beach",
    "Tallahassee",
  ]),
  stateContent("new-jersey", "New Jersey", [
    "Newark",
    "Jersey City",
    "Edison",
    "Princeton",
    "Hoboken",
    "Woodbridge",
    "Iselin",
    "Fort Lee",
  ], "Christmas gifts from India are a common order for Edison, Iselin, and Jersey City addresses."),
  {
    slug: "los-angeles",
    label: "Los Angeles",
    region: "city",
    state: "California",
    headline: "Send Christmas Gifts to Los Angeles, California",
    metaExtra: "Send Christmas gifts to LA, Hollywood, Pasadena, Irvine, and Los Angeles County. Flowers, cakes, and hampers are packed in the USA.",
    intro: [
      "Los Angeles spreads from Downtown and the San Fernando Valley to West LA and nearby Orange County. A Christmas bouquet, cake, or hamper from UsaRakhi is packed in the United States and delivered to that LA address.",
      "Christmas gifts from India still ship inside the USA. Flowers and hampers take about 5 business days. A Christmas cake uses the delivery method you choose at checkout.",
    ],
    delivery: {
      heading: "Christmas delivery in Los Angeles",
      paragraphs: [
        "We deliver to Los Angeles neighborhoods, LA County cities, and nearby Southern California areas. Flowers and hampers take about 5 business days after dispatch.",
        "Whether the address is an apartment near UCLA, a home in Pasadena, or an office in Downtown LA, enter the complete street address and unit number.",
      ],
    },
    areas: {
      heading: "LA Areas We Frequently Deliver To",
      items: [
        "Downtown LA & Hollywood",
        "Santa Monica & West LA",
        "Pasadena & San Gabriel Valley",
        "Torrance & South Bay",
        "Woodland Hills & San Fernando Valley",
        "Irvine & Orange County (nearby)",
      ],
    },
    whyUs: {
      heading: "Why Los Angeles Families Trust UsaRakhi",
      bullets: [
        "Domestic USA shipping to Los Angeles",
        "Christmas flowers for a Los Angeles table",
        "Christmas cakes and hampers that are in the catalogue",
        "Order from India and pay in INR or USD",
        "Dedicated WhatsApp support",
      ],
    },
    howTo: {
      heading: "Send Christmas gifts to Los Angeles",
      steps: [
        "Choose a Christmas flower, cake, or hamper from the products above.",
        "Add it to the cart and enter the Los Angeles delivery address.",
        "Choose USD or INR payment at checkout.",
        "We ship within the USA, so the parcel skips international customs.",
        "Flowers and hampers arrive in about 5 business days.",
      ],
    },
    faqs: [
      {
        q: "Can I send Christmas gifts to Los Angeles from India?",
        a: "Yes. Order on UsaRakhi, enter the LA delivery address, and pay in INR or USD. The gift ships inside the United States.",
      },
      {
        q: "How long does Christmas delivery to LA take?",
        a: "Christmas flowers and hampers usually take about 5 business days after dispatch to Los Angeles and most Southern California addresses. Cakes use the checkout delivery method.",
      },
      {
        q: "Which Christmas gifts can I send to Los Angeles?",
        a: "Christmas flowers, Christmas cakes, and Christmas hampers shown on this page. Open a product to see exactly what is packed.",
      },
    ],
    relatedCategories: [...sharedCategories],
  },
  {
    slug: "san-francisco",
    label: "San Francisco",
    region: "city",
    state: "California",
    headline: "Send Christmas Gifts to San Francisco and the Bay Area",
    metaExtra: "Send Christmas gifts to San Francisco, Oakland, San Jose, and the Bay Area. Flowers, cakes, and hampers are packed in the USA.",
    intro: [
      "The San Francisco Bay Area — San Francisco, Oakland, San Jose, and Silicon Valley — can receive Christmas flowers, cakes, and hampers as domestic USA parcels.",
      "Order from anywhere. A Bay Area Christmas gift is packed in the United States, so it is not an international shipment.",
    ],
    delivery: {
      heading: "Christmas delivery in the Bay Area",
      paragraphs: [
        "We deliver to San Francisco, the Peninsula, the East Bay (Oakland, Fremont), and the South Bay (San Jose, Sunnyvale). Flowers and hampers take about 5 business days after dispatch.",
        "Students and families in the Bay Area often receive Christmas hampers from relatives abroad. The product page lists what is inside the box.",
      ],
    },
    areas: {
      heading: "Bay Area Locations We Serve",
      items: ["San Francisco", "Oakland", "San Jose", "Fremont", "Sunnyvale", "Palo Alto", "Berkeley", "Mountain View"],
    },
    whyUs: {
      heading: "Why Choose UsaRakhi for San Francisco Delivery",
      bullets: [
        "Bay Area delivery in about 5 business days for flowers and hampers",
        "Christmas flowers and Christmas hampers",
        "Christmas cakes with the delivery method chosen at checkout",
        "INR and USD checkout",
        "Email and WhatsApp order support",
      ],
    },
    howTo: {
      heading: "How to send Christmas gifts to San Francisco",
      steps: [
        "Choose a Christmas flower, cake, or hamper.",
        "Enter the Bay Area US address at checkout.",
        "Pay in USD or INR.",
        "We ship domestically within the USA.",
        "Flowers and hampers take about 5 business days.",
      ],
    },
    faqs: [
      {
        q: "Do you deliver Christmas gifts to Silicon Valley?",
        a: "Yes. We deliver Christmas flowers, cakes, and hampers to San Jose, Sunnyvale, Mountain View, Palo Alto, and other Bay Area cities.",
      },
      {
        q: "Can I send Christmas gifts to San Francisco from Delhi?",
        a: "Yes. UsaRakhi accepts orders from India for San Francisco addresses. The parcel ships inside the United States.",
      },
    ],
    relatedCategories: [...sharedCategories],
  },
  {
    slug: "chicago",
    label: "Chicago",
    region: "city",
    state: "Illinois",
    headline: "Send Christmas Gifts to Chicago, Illinois",
    metaExtra: "Send Christmas gifts to Chicago, Naperville, Schaumburg, and Chicagoland. Flowers, cakes, and hampers ship inside the USA.",
    intro: [
      "Chicago and the greater Chicagoland area — Naperville, Schaumburg, and Evanston — can receive Christmas flowers, cakes, and hampers through UsaRakhi's domestic US shipping.",
      "Christmas gifts from India are packed in the United States. Illinois addresses are delivered in about 5 business days for flowers and hampers.",
    ],
    delivery: {
      heading: "Christmas delivery in Chicago",
      paragraphs: [
        "We ship to Chicago, suburban Cook County, DuPage County, and greater Illinois. Flowers and hampers take about 5 business days after dispatch.",
        "A Chicago Christmas hamper is the boxed gift. A bouquet is the flower order. A cake follows the delivery method selected at checkout.",
      ],
    },
    areas: {
      heading: "Chicagoland Areas We Serve",
      items: ["Downtown Chicago", "Naperville", "Schaumburg", "Evanston", "Skokie", "Aurora", "Oak Brook"],
    },
    whyUs: {
      heading: "Why Chicago Families Choose UsaRakhi",
      bullets: [
        "Illinois delivery in about 5 business days for flowers and hampers",
        "Christmas flowers, cakes, and hampers",
        "Order from India with ease",
        "Secure online payment",
        "Festival-ready packaging",
      ],
    },
    howTo: {
      heading: "Send Christmas gifts to Chicago",
      steps: [
        "Choose a Christmas flower, cake, or hamper, then add it to the cart.",
        "Enter the Chicago-area US address.",
        "Check out with USD or INR.",
        "We ship inside the USA.",
        "Order several business days before Christmas Day, Friday, December 25, 2026.",
      ],
    },
    faqs: [
      {
        q: "How long does Christmas delivery to Chicago take?",
        a: "Christmas flowers and hampers usually take about 5 business days after dispatch to Chicago and most Illinois addresses.",
      },
      {
        q: "Do you deliver to Chicago suburbs?",
        a: "Yes. Naperville, Schaumburg, Evanston, and all Chicagoland suburbs are covered.",
      },
    ],
    relatedCategories: [...sharedCategories],
  },
  {
    slug: "houston",
    label: "Houston",
    region: "city",
    state: "Texas",
    headline: "Send Christmas Gifts to Houston, Texas",
    metaExtra: "Send Christmas gifts to Houston, Sugar Land, Katy, and Greater Houston. Flowers, cakes, and hampers are packed in the USA.",
    intro: [
      "Whether your family lives in Sugar Land, Katy, the Energy Corridor, or central Houston, UsaRakhi delivers Christmas flowers, cakes, and hampers as US parcels.",
      "Christmas gifts from India to Houston are packed in the United States. Flowers and hampers take about 5 business days.",
    ],
    delivery: {
      heading: "Christmas delivery in Houston",
      paragraphs: [
        "We deliver throughout Houston, Harris County, and nearby Texas communities. Flowers and hampers take about 5 business days after dispatch.",
        "Families sending to Houston's tech, medical, and energy neighborhoods can choose a bouquet, a cake, or a hamper from the products listed above.",
      ],
    },
    areas: {
      heading: "Houston Areas We Serve",
      items: ["Downtown Houston", "Sugar Land", "Katy", "Pearland", "The Woodlands", "Cypress", "Memorial"],
    },
    whyUs: {
      heading: "Why Houston Families Choose UsaRakhi",
      bullets: [
        "Texas delivery in about 5 business days for flowers and hampers",
        "Christmas hampers and Christmas flowers",
        "Christmas cakes with checkout delivery options",
        "INR payment for India-based sisters",
        "Responsive customer support",
      ],
    },
    howTo: {
      heading: "How to send Christmas gifts to Houston",
      steps: [
        "Choose a Christmas flower, cake, or hamper.",
        "Enter the Houston US address at checkout.",
        "Pay securely online.",
        "We ship within the USA.",
        "Flowers and hampers take about 5 business days.",
      ],
    },
    faqs: [
      {
        q: "Do you deliver to Sugar Land and Katy?",
        a: "Yes. We deliver to all Houston suburbs including Sugar Land, Katy, Pearland, and The Woodlands.",
      },
      {
        q: "Can I send gifts from Mumbai to Houston?",
        a: "Yes. Order on UsaRakhi.com, enter the Houston address, and pay in INR via Razorpay.",
      },
    ],
    relatedCategories: [...sharedCategories],
  },
];

const cityMap = new Map(cityPages.map((c) => [c.slug, c]));

export function getCityContent(slug: string): CityPageContent | undefined {
  return cityMap.get(slug);
}

export function allCityContent(): CityPageContent[] {
  return cityPages;
}
