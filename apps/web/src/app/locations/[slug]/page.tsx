import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeProductTypeSection } from "@/components/HomeProductTypeSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CityContentSection } from "@/components/CityContentSection";
import { SeoLocationLanding } from "@/components/SeoLocationLanding";
import { SecondaryCityLanding, buildSecondaryCityFaqs } from "@/components/SecondaryCityLanding";
import { JsonLd } from "@/components/JsonLd";
import {
  allSeoLocationSlugs,
  getSeoLocation,
  locationPublicPath,
  locationSeoKeywords,
} from "@/lib/content/seo-data";
import { getCityContent } from "@/lib/content/city-pages";
import {
  getSecondaryCity,
  isExpressMetro,
  secondaryCityIntro,
} from "@/lib/content/city-delivery-tiers";
import { LocationOccasionCopy } from "@/components/LocationOccasionCopy";
import { loadStorefrontSections, type StorefrontSection } from "@/lib/storefront-sections";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceAreaJsonLd } from "@/lib/seo";
import { buildLocationContent } from "@/components/SeoLocationLanding";
import { site } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Same as homepage: always load the full live catalog (avoid stale 20-product ISR HTML). */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export function generateStaticParams() {
  return allSeoLocationSlugs().map((slug) => ({ slug }));
}

/** Exact titles and descriptions for the specified gift-location pages. */
const specifiedLocationSeo: Record<string, { title: string; description: string }> = {
  "fairfax-virginia": {
    title: "Send Gifts to Fairfax, Virginia | UsaRakhi",
    description:
      "Send gifts to Fairfax, Virginia, with UsaRakhi. Explore Indian sweets, chocolates, dry fruit combos and Diwali and Bhai Dooj gifts for family.",
  },
  atlanta: {
    title: "Send Gifts to Atlanta, Georgia | UsaRakhi",
    description:
      "Send gifts to Atlanta, Georgia, with UsaRakhi. Discover Indian sweets, chocolate combos and festive hampers for Diwali, Bhai Dooj and special occasions.",
  },
  austin: {
    title: "Send Gifts to Austin, Texas | UsaRakhi",
    description:
      "Send gifts to Austin, Texas, with UsaRakhi. Shop Indian sweets, dry fruit gifts, chocolates and festive combos for Diwali and Bhai Dooj.",
  },
  dallas: {
    title: "Send Gifts to Dallas, Texas | UsaRakhi",
    description:
      "Send gifts to Dallas, Texas, with UsaRakhi. Explore traditional Indian sweets, dry fruit hampers and chocolate gifts for Diwali and Bhai Dooj.",
  },
  houston: {
    title: "Send Gifts to Houston, Texas | UsaRakhi",
    description:
      "Send gifts to Houston, Texas, with UsaRakhi. Find Indian sweets, chocolates and festive gift combos for Diwali, Bhai Dooj and family celebrations.",
  },
  chicago: {
    title: "Send Gifts to Chicago, Illinois | UsaRakhi",
    description:
      "Send gifts to Chicago, Illinois, with UsaRakhi. Discover Indian mithai, dry fruit combos, chocolates and festive hampers for Diwali and Bhai Dooj.",
  },
  "san-francisco": {
    title: "Send Gifts to San Francisco, CA | UsaRakhi",
    description:
      "Send gifts to San Francisco with UsaRakhi. Shop Indian sweets, chocolates, dry fruits and festive gift hampers for Diwali, Bhai Dooj and loved ones.",
  },
  "los-angeles": {
    title: "Send Gifts to Los Angeles, CA | UsaRakhi",
    description:
      "Send gifts to Los Angeles with UsaRakhi. Explore Indian sweets, chocolate combos and dry fruit hampers for Diwali, Bhai Dooj and special occasions.",
  },
  "new-jersey": {
    title: "Send Gifts to New Jersey, USA | UsaRakhi",
    description:
      "Send gifts to New Jersey with UsaRakhi. Find Indian sweets, chocolates, dry fruit combos and festive hampers for Diwali and Bhai Dooj.",
  },
  california: {
    title: "Send Gifts to California, USA | UsaRakhi",
    description:
      "Send gifts across California with UsaRakhi. Explore Indian sweets, dry fruit combos, chocolates and festive hampers for Diwali and Bhai Dooj.",
  },
  "new-york": {
    title: "Send Gifts to New York, USA | UsaRakhi",
    description:
      "Send gifts to New York with UsaRakhi. Shop Indian sweets, chocolate combos, dry fruit gifts and festive hampers for Diwali and Bhai Dooj.",
  },
  texas: {
    title: "Send Gifts to Texas, USA | UsaRakhi",
    description:
      "Send gifts across Texas with UsaRakhi. Discover Indian sweets, chocolates, dry fruit combos and Diwali and Bhai Dooj gift hampers.",
  },
  florida: {
    title: "Send Gifts to Florida, USA | UsaRakhi",
    description:
      "Send gifts to Florida with UsaRakhi. Explore Indian sweets, chocolates, dry fruit combos and festive hampers for Diwali, Bhai Dooj and family.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = locationPublicPath(slug);
  const specified = specifiedLocationSeo[slug];
  if (specified) {
    const location = getSeoLocation(slug);
    return pageMetadata({
      title: specified.title,
      description: specified.description,
      path,
      absoluteTitle: true,
      ...(location ? { keywords: locationSeoKeywords(location).join(", ") } : {}),
    });
  }

  // Express metros: prefer individually maintained city-pages copy for title/description.
  const cityContent = getCityContent(slug);
  if (isExpressMetro(slug) && cityContent) {
    return pageMetadata({
      title: `Send Diwali and Bhai Dooj Gifts to ${cityContent.label}, USA | Fast Delivery`,
      description:
        cityContent.metaExtra ??
        `Send Diwali gifts and Bhai Dooj gifts to ${cityContent.label}, USA with ${site.name}. Festive gift combos, sweets, chocolates, and dry fruit hampers with standard USA delivery.`,
      path,
      keywords: `diwali gifts ${cityContent.label}, bhai dooj gifts ${cityContent.label}, sweet combos, dry fruit hampers, UsaRakhi`,
      absoluteTitle: true,
    });
  }

  const secondary = getSecondaryCity(slug);
  if (secondary) {
    const place = `${secondary.name}, ${secondary.state}`;
    return pageMetadata({
      title: `Send Diwali and Bhai Dooj Gifts to ${place} | 5–7 Day USA Delivery | ${site.name}`,
      description: `Send Diwali gifts and Bhai Dooj gifts to ${place} with ${site.name}. Domestic USA shipping in 5–7 business days for sweet combos, chocolates, and dry fruit hampers. Razorpay checkout.`,
      path,
      keywords: `diwali gifts ${secondary.name}, bhai dooj gifts ${secondary.name}, ${secondary.state}, sweet combos, dry fruit hampers`,
      absoluteTitle: true,
    });
  }

  const location = getSeoLocation(slug);
  if (!location) return { title: "Gifts Delivery" };

  const place =
    location.region === "state"
      ? location.name
      : location.state
        ? `${location.name}, ${location.state}`
        : location.name;
  const warehouseNote = location.isCaliforniaWarehouse
    ? " Ships from our California warehouse for faster West Coast delivery."
    : location.state
      ? ` Domestic USA shipping to ${place} — no customs delays.`
      : " Domestic USA shipping nationwide — no customs delays.";
  const regionNote =
    location.region === "state"
      ? `Browse Diwali gift combos, sweet boxes, chocolate combos, and dry fruit hampers for addresses across ${location.name}.`
      : `Order online for doorstep delivery in ${place}${location.state ? ` and nearby ${location.state} metros` : ""}.`;

  return pageMetadata({
    title: `Send Diwali and Bhai Dooj Gifts to ${place} | ${site.name}`,
    description: `Send Diwali gifts and Bhai Dooj gifts to ${place} with ${site.name}.${warehouseNote} ${regionNote} Secure Razorpay checkout.`,
    path,
    keywords: locationSeoKeywords(location).join(", "),
    absoluteTitle: true,
  });
}

function LocationProductSections({ sections }: { sections: StorefrontSection[] }) {
  if (sections.length === 0) {
    return (
      <p className="text-slate-500 mb-8">
        <Link href="/products" className="text-nav hover:underline">
          Browse gifts
        </Link>
      </p>
    );
  }
  return (
    <div className="mb-8">
      {sections.map((section) => (
        <HomeProductTypeSection
          key={section.id}
          id={`${section.id}`}
          title={section.title}
          href={section.href}
          products={section.products}
          embedded
        />
      ))}
    </div>
  );
}

export default async function SeoLocationPage({ params }: Props) {
  const { slug } = await params;

  let sections: StorefrontSection[] = [];
  try {
    sections = await loadStorefrontSections();
  } catch {
    sections = [];
  }

  // --- Express metros: individually maintained CityContentSection ---
  const cityContent = getCityContent(slug);
  if (isExpressMetro(slug) && cityContent) {
    const crumbs = [
      { label: "Home", href: "/" },
      { label: `Send Gifts to ${cityContent.label}` },
    ];
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <JsonLd
          data={[
            breadcrumbJsonLd(
              crumbs.map((c) => ({ name: c.label, path: c.href ?? locationPublicPath(slug) }))
            ),
            faqJsonLd(cityContent.faqs),
            serviceAreaJsonLd({ label: cityContent.label, slug, state: cityContent.state }),
          ]}
        />
        <Breadcrumbs items={crumbs} />
        <LocationOccasionCopy />
        <h1 className="text-3xl font-bold text-primary mb-2">
          Send Diwali and Bhai Dooj Gifts to {cityContent.label}, USA
        </h1>
        <p className="text-slate-600 mb-8">
          {cityContent.metaExtra ??
            `Diwali gift combos and Bhai Dooj gifts for ${cityContent.label}. Domestic USA shipping for sweets, chocolates, and dry fruit hampers.`}
        </p>
        <LocationProductSections sections={sections} />
        <CityContentSection content={cityContent} />
      </div>
    );
  }

  // --- Secondary doorways: shared thin template ---
  const secondary = getSecondaryCity(slug);
  if (secondary) {
    const place = `${secondary.name}, ${secondary.state}`;
    const crumbs = [
      { label: "Home", href: "/" },
      { label: `Send Gifts to ${secondary.name}` },
    ];
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <JsonLd
          data={[
            breadcrumbJsonLd(
              crumbs.map((c) => ({ name: c.label, path: c.href ?? locationPublicPath(slug) }))
            ),
            faqJsonLd([...buildSecondaryCityFaqs(secondary)]),
            serviceAreaJsonLd({ label: secondary.name, slug, state: secondary.state }),
          ]}
        />
        <Breadcrumbs items={crumbs} />
        <LocationOccasionCopy />
        <h1 className="text-3xl font-bold text-primary mb-2">
          Send Diwali and Bhai Dooj Gifts to {place}
        </h1>
        <p className="text-slate-600 mb-8">
          {secondaryCityIntro(secondary.slug, secondary.name, secondary.state)}
        </p>
        <LocationProductSections sections={sections} />
        <SecondaryCityLanding city={secondary} />
      </div>
    );
  }

  // --- All other SEO locations (states + remaining cities) ---
  const location = getSeoLocation(slug);
  if (!location) notFound();

  const place =
    location.region === "state"
      ? location.name
      : location.state
        ? `${location.name}, ${location.state}`
        : location.name;

  const content = buildLocationContent(location);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: `Send Gifts to ${place}` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((c) => ({ name: c.label, path: c.href ?? locationPublicPath(slug) }))),
          faqJsonLd(content.faqs),
          serviceAreaJsonLd({ label: place, slug, state: location.state ?? undefined }),
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <LocationOccasionCopy />
      <h1 className="text-3xl font-bold text-primary mb-2">
        Send Diwali and Bhai Dooj Gifts to {place}
      </h1>
      <p className="text-slate-600 mb-8">
        Send Diwali gift combos, Bhai Dooj gifts, sweets, chocolates, and dry fruit hampers to {place}{" "}
        with {site.name}. Domestic USA shipping and secure checkout.
      </p>

      <LocationProductSections sections={sections} />

      <SeoLocationLanding location={location} />
    </div>
  );
}
