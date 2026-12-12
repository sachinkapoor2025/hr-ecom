import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { HomeProductTypeSection } from "@/components/HomeProductTypeSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CityContentSection } from "@/components/CityContentSection";
import { SheetArticleView } from "@/components/SheetArticleView";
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
import { loadStorefrontSections, type StorefrontSection } from "@/lib/storefront-sections";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceAreaJsonLd } from "@/lib/seo";
import { buildLocationContent } from "@/components/SeoLocationLanding";
import { seoSheetCities } from "@/lib/content/seo-sheet";
import { christmasKeywords, christmasMeta } from "@/lib/content/location-christmas";
import { site } from "@/lib/site";
import { sheetArticles } from "@/lib/content/sheet-articles";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Same as homepage: always load the full live catalog (avoid stale 20-product ISR HTML). */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export function generateStaticParams() {
  return allSeoLocationSlugs().map((slug) => ({ slug }));
}

/** Titles and descriptions for the footer location pages. Each local clause is different. */
const specifiedLocationSeo: Record<string, { title: string; description: string }> = {
  "fairfax-virginia": christmasMeta("Fairfax, Virginia", "Northern Virginia addresses,"),
  atlanta: christmasMeta("Atlanta, Georgia", "Metro Atlanta,"),
  austin: christmasMeta("Austin, Texas", "Austin and nearby Travis County,"),
  dallas: christmasMeta("Dallas, Texas", "Dallas–Fort Worth,"),
  houston: christmasMeta("Houston, Texas", "Houston, Sugar Land, and Katy,"),
  chicago: christmasMeta("Chicago, Illinois", "Chicago and Chicagoland,"),
  "san-francisco": christmasMeta("San Francisco, CA", "San Francisco and the Bay Area,"),
  "los-angeles": christmasMeta("Los Angeles, CA", "Los Angeles County,"),
  "new-jersey": christmasMeta("New Jersey, USA", "New Jersey, including Edison and Jersey City,"),
  california: christmasMeta("California, USA", "California, from the Bay Area to Southern California,"),
  "new-york": christmasMeta("New York, USA", "New York City and New York State,"),
  texas: christmasMeta("Texas, USA", "Texas, including Houston, Dallas, and Austin,"),
  florida: christmasMeta("Florida, USA", "Florida, including Miami, Orlando, and Tampa,"),
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = locationPublicPath(slug);
  const article = sheetArticles[path];
  if (article) {
    return pageMetadata({
      title: article.title,
      description: article.description,
      path,
      absoluteTitle: true,
      keywords: seoSheetCities[slug]?.keywords ?? article.h1,
    });
  }
  const sheetCity = seoSheetCities[slug];
  if (sheetCity) {
    return pageMetadata({
      ...sheetCity,
      path,
      absoluteTitle: true,
    });
  }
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
      title: `Send Christmas Gifts to ${cityContent.label}, USA | UsaRakhi`,
      description:
        cityContent.metaExtra ??
        `Send Christmas gifts to ${cityContent.label}, USA from India or anywhere. Christmas flowers, cakes, and hampers are packed in the USA.`,
      path,
      keywords: christmasKeywords(cityContent.label).join(", "),
      absoluteTitle: true,
    });
  }

  const secondary = getSecondaryCity(slug);
  if (secondary) {
    const place = `${secondary.name}, ${secondary.state}`;
    return pageMetadata({
      title: `Send Christmas Gifts to ${place} | ${site.name}`,
      description: `Send Christmas gifts to ${place} from India or anywhere. Christmas flowers, cakes, and hampers are packed in the USA and delivered in about 5 business days.`,
      path,
      keywords: christmasKeywords(place).join(", "),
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
      ? `Christmas flowers, cakes, and hampers for addresses across ${location.name}.`
      : `Doorstep Christmas delivery in ${place}${location.state ? `, ${location.state}` : ""}.`;

  return pageMetadata({
    title: `Send Christmas Gifts to ${place} | ${site.name}`,
    description: `Send Christmas gifts to ${place} from India or anywhere with ${site.name}.${warehouseNote} ${regionNote}`,
    path,
    keywords: locationSeoKeywords(location).join(", "),
    absoluteTitle: true,
  });
}

const christmasSectionCopy: Record<string, { title: string; href: string }> = {
  "home-flowers": { title: "Christmas Flowers to USA", href: "/flower-to-usa" },
  "home-cakes": { title: "Christmas Cakes to USA", href: "/cakes-to-usa" },
  "home-hampers": { title: "Christmas Hampers to USA", href: "/hampers-to-usa" },
};

function GiftCatalogSections({ sections }: { sections: StorefrontSection[] }) {
  const chosen = ["home-flowers", "home-cakes", "home-hampers"]
    .map((id) => sections.find((section) => section.id === id))
    .filter((section): section is StorefrontSection => Boolean(section));
  if (chosen.length === 0) return null;
  return (
    <div className="mb-8">
      {chosen.map((section) => (
        <HomeProductTypeSection
          key={section.id}
          id={section.id}
          title={section.title}
          products={section.products}
          embedded
        />
      ))}
    </div>
  );
}

function LocationProductSections({ sections }: { sections: StorefrontSection[] }) {
  const christmas = ["home-flowers", "home-cakes", "home-hampers"]
    .map((id) => {
      const section = sections.find((item) => item.id === id);
      const copy = christmasSectionCopy[id];
      if (!section || !copy) return null;
      const products = section.products.filter((product) =>
        (product.tags ?? []).includes("occasion-christmas")
      );
      if (products.length === 0) return null;
      return { ...section, title: copy.title, href: copy.href, products };
    })
    .filter((section): section is StorefrontSection => Boolean(section));

  if (christmas.length === 0) {
    return (
      <p className="text-slate-500 mb-8">
        <Link href="/christmas-gifts-to-usa" className="text-nav hover:underline">
          Browse Christmas gifts
        </Link>
      </p>
    );
  }
  return (
    <div className="mb-8">
      {christmas.map((section) => (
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

  const article = sheetArticles[locationPublicPath(slug)];
  if (article) {
    const location = getSeoLocation(slug);
    const crumbs = [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/products" },
      { label: article.h1 },
    ];
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <JsonLd
          data={[
            breadcrumbJsonLd(crumbs.map((c) => ({ name: c.label, path: c.href ?? article.path }))),
            faqJsonLd(article.faqs),
            serviceAreaJsonLd({
              label: location?.name ?? article.h1,
              slug,
              state: location?.state ?? undefined,
            }),
          ]}
        />
        <Breadcrumbs items={crumbs} />
        <h1 className="text-3xl font-bold text-primary mb-6">{article.h1}</h1>
        <GiftCatalogSections sections={sections} />
        <SheetArticleView article={article} />
      </div>
    );
  }

  // --- Express metros: individually maintained CityContentSection ---
  const cityContent = getCityContent(slug);
  if (isExpressMetro(slug) && cityContent) {
    const crumbs = [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/products" },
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
        <h1 className="text-3xl font-bold text-primary mb-6">
          Send Christmas Gifts to {cityContent.label}, USA
        </h1>
        <LocationProductSections sections={sections} />
        <p className="text-slate-600 mb-8">
          {cityContent.metaExtra ??
            `Christmas flowers, cakes, and hampers for ${cityContent.label}. Packed in the USA and shipped as a domestic parcel.`}
        </p>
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
      { label: "Shop", href: "/products" },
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
        <h1 className="text-3xl font-bold text-primary mb-6">
          Send Christmas Gifts to {place}
        </h1>
        <LocationProductSections sections={sections} />
        <p className="text-slate-600 mb-8">
          {secondaryCityIntro(secondary.slug, secondary.name, secondary.state)}
        </p>
        <SecondaryCityLanding city={secondary} />
      </div>
    );
  }

  // --- All other SEO locations (states + remaining cities) ---
  const location = getSeoLocation(slug);
  if (!location) redirect("/");

  const place =
    location.region === "state"
      ? location.name
      : location.state
        ? `${location.name}, ${location.state}`
        : location.name;

  const content = buildLocationContent(location);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/products" },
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
      <h1 className="text-3xl font-bold text-primary mb-6">
        Send Christmas Gifts to {place}
      </h1>
      <LocationProductSections sections={sections} />
      <p className="text-slate-600 mb-8">
        Send Christmas gifts to {place} with {site.name}. Christmas flowers, cakes, and hampers are packed
        in the USA and shipped as domestic parcels.
      </p>
      <SeoLocationLanding location={location} />
    </div>
  );
}
