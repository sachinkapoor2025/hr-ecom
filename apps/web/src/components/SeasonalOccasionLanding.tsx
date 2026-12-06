import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SeasonalProductCard } from "@/components/SeasonalProductCard";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";
import {
  categoryLinksFromProducts,
  groupSeasonalProducts,
  type SeasonalSection,
} from "@/lib/seasonal-gifts";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd } from "@/lib/seo";
import { categoryHref } from "@/lib/category-urls";
import { productHasListingImage } from "@/lib/product-listing";
import { cityLinks, cityNavHref, site, valentinesWeek, valentinesWeekHref } from "@/lib/site";

const FEATURED_CITY_SLUGS = ["california", "new-york", "texas", "florida", "new-jersey", "chicago"] as const;

export type SeasonalFaq = { q: string; a: string };

export type SeasonalStory = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  afterBullets?: string[];
  points?: { title: string; text: string }[];
};

export type SeasonalPageCopy = {
  path: string;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  dateLabel: string;
  dateValue: string;
  dateNote: string;
  tone: "christmas" | "new-year" | "diwali" | "valentine" | "bhai-dooj";
  bannerImage?: { src: string; alt: string; width: number; height: number };
  intro: string[];
  introLinks: { phrase: string; href: string }[];
  sections: SeasonalSection[];
  bannerHeading: string;
  bannerText: string;
  stories?: SeasonalStory[];
  faqHeading?: string;
  faqs: SeasonalFaq[];
  otherOccasion: { href: string; label: string; text: string };
  /** Document article: products first, then this copy, without the extra shop blocks. */
  focusedArticle?: boolean;
};

export function SeasonalOccasionLanding({
  copy,
  products,
}: {
  copy: SeasonalPageCopy;
  products: Product[];
}) {
  const groups = groupSeasonalProducts(products.filter(productHasListingImage), copy.sections);
  const visibleProducts = groups.flatMap((group) => group.products);
  const categoryLinks = categoryLinksFromProducts(visibleProducts).filter((link) => {
    if (copy.tone === "diwali") return link.href.includes("diwali") && link.label !== "Diwali hampers";
    if (copy.tone === "bhai-dooj") return link.href.includes("bhai-dooj") && link.label !== "Bhai Dooj gifts";
    return !link.href.includes("bhai-dooj") && !link.href.includes("diwali");
  });
  const productsFirst = copy.tone === "valentine" || copy.focusedArticle === true;
  const budget = createInlineLinkBudget(copy.focusedArticle ? 40 : 6);
  const cities = FEATURED_CITY_SLUGS.map((slug) => cityLinks.find((city) => city.slug === slug)).filter(
    (city): city is (typeof cityLinks)[number] => Boolean(city)
  );
  const imageAltSuffix =
    copy.tone === "christmas"
      ? "Christmas gift box for USA delivery"
      : copy.tone === "diwali"
        ? "Diwali gift box for USA delivery"
        : copy.tone === "bhai-dooj"
          ? "Bhai Dooj gift box for USA delivery"
        : copy.tone === "valentine"
          ? "Valentine's Day gift for USA delivery"
          : "New Year gift box for USA delivery";
  const showBuyNow = copy.tone === "valentine";

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Shop", path: "/products" },
      { name: copy.breadcrumb, path: copy.path },
    ]),
    faqJsonLd(copy.faqs),
    itemListJsonLd(
      copy.h1,
      visibleProducts.map((product) => ({
        name: product.name,
        path: `/products/${product.slug}`,
      }))
    ),
  ];

  return (
    <div>
      <JsonLd data={jsonLd} />
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/products" },
            { label: copy.breadcrumb },
          ]}
        />
        <h1 className="mt-6 text-3xl font-bold text-primary">{copy.h1}</h1>
      </div>

      <div id="gifts" className="scroll-mt-[calc(var(--site-header-height,5rem)+1rem)]">
        {groups.map((group) => (
          <section
            key={group.section.id}
            id={group.section.id}
            className="max-w-7xl mx-auto px-4 py-12 scroll-mt-[calc(var(--site-header-height,5rem)+1rem)]"
          >
            {!productsFirst && !copy.focusedArticle && group.section.heading ? (
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">{group.section.heading}</h2>
            ) : null}
            {!productsFirst && !copy.focusedArticle && group.section.intro ? (
              <p className="text-slate-600 mb-8 max-w-3xl leading-relaxed">{group.section.intro}</p>
            ) : null}
            <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 lg:grid-cols-5">
              {group.products.map((product) => (
                <SeasonalProductCard
                  key={product.slug}
                  product={product}
                  imageAlt={`${product.name} — ${imageAltSuffix}`}
                  showBuyNow={showBuyNow}
                />
              ))}
            </div>
          </section>
        ))}
        {groups.length === 0 && (
          <section className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-2xl font-bold text-primary mb-3">Gift boxes</h2>
            <p className="text-slate-600 mb-4">
              Nothing in this group is in stock right now. Browse the live shop for gift boxes that can be ordered today.
            </p>
            <Link href="/products" className="text-nav font-semibold hover:underline">
              Shop all gifts
            </Link>
          </section>
        )}
      </div>

      <section className="max-w-7xl mx-auto px-4 py-12">
        {productsFirst && !copy.focusedArticle && (
          <div className="mb-10 max-w-3xl space-y-8">
            {groups.map((group) =>
              group.section.heading || group.section.intro ? (
                <div key={`${group.section.id}-copy`}>
                  {group.section.heading ? (
                    <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">{group.section.heading}</h2>
                  ) : null}
                  {group.section.intro ? (
                    <p className="text-slate-600 leading-relaxed">{group.section.intro}</p>
                  ) : null}
                </div>
              ) : null
            )}
          </div>
        )}
        <div className="max-w-3xl space-y-4 text-slate-700 leading-relaxed">
          {copy.intro.map((paragraph) => (
            <p key={paragraph}>{applyInlineLinks(paragraph, copy.introLinks, budget)}</p>
          ))}
        </div>
        {!copy.focusedArticle && categoryLinks.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-bold text-primary mb-3">Shop the collections these gifts come from</h2>
            <ul className="flex flex-wrap gap-2">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary hover:border-nav hover:text-nav"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={
                    copy.tone === "diwali"
                      ? categoryHref("diwali")
                      : copy.tone === "bhai-dooj"
                        ? categoryHref("bhai-dooj")
                        : "/products"
                  }
                  className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary hover:border-nav hover:text-nav"
                >
                  All gifts
                </Link>
              </li>
            </ul>
          </div>
        )}
      </section>

      {copy.tone === "valentine" && (
        <nav aria-label="Valentine's week" className="max-w-7xl mx-auto px-4 py-8">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {valentinesWeek.map((day) => (
                <li
                  key={day.id}
                  id={day.id}
                  className="scroll-mt-[calc(var(--site-header-height,5rem)+1rem)] rounded-2xl border border-[#eadfce] bg-[#fff7f8] px-4 py-5 text-center"
                >
                  <Link href={valentinesWeekHref(day.id)} className="font-semibold text-[#183a68] hover:text-nav">
                    {day.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      )}

      {copy.stories?.map((story) => (
        <section key={story.id} id={story.id} className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">{story.heading}</h2>
          {story.paragraphs.length > 0 && (
            <div className="max-w-3xl space-y-4 text-slate-700 leading-relaxed">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{applyInlineLinks(paragraph, copy.introLinks, budget)}</p>
              ))}
            </div>
          )}
          {story.bullets && story.bullets.length > 0 ? (
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-slate-700">
              {story.bullets.map((item) => (
                <li key={item}>{applyInlineLinks(item, copy.introLinks, budget)}</li>
              ))}
            </ul>
          ) : null}
          {story.afterBullets && story.afterBullets.length > 0 ? (
            <div className="mt-4 max-w-3xl space-y-4 text-slate-700 leading-relaxed">
              {story.afterBullets.map((paragraph) => (
                <p key={paragraph}>{applyInlineLinks(paragraph, copy.introLinks, budget)}</p>
              ))}
            </div>
          ) : null}
          {story.points && story.points.length > 0 && (
            <div className={`${story.paragraphs.length > 0 ? "mt-8" : "mt-2"} grid md:grid-cols-2 gap-4`}>
              {story.points.map((point) => (
                <article key={point.title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-bold text-primary mb-2">{point.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {applyInlineLinks(point.text, copy.introLinks, budget)}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      ))}

      {!copy.focusedArticle ? (
      <section className="bg-slate-50 border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-primary mb-6">How to send a gift with {site.name}</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Choose an in-stock gift box on this page. The photo, name, and price are the live catalog.",
              showBuyNow
                ? "Use Add to cart to keep browsing, or Buy now to open checkout with that gift."
                : "Use Add to cart, then open the cart when you are ready to check out.",
              "Enter the US delivery address and pay with the same Razorpay or Stripe options used sitewide.",
              "We pack the order in the United States and ship it domestically. The shipping charge is confirmed at checkout. Cakes have their own delivery charge.",
            ].map((step, index) => (
              <li key={step} className="rounded-xl bg-white border border-slate-200 p-4">
                <p className="text-nav font-bold mb-2">0{index + 1}</p>
                <p className="text-sm text-slate-700 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-slate-600">
            <Link href="/shipping" className="text-nav font-semibold hover:underline">
              Read shipping and delivery
            </Link>
            {" · "}
            <Link href="/faq" className="text-nav font-semibold hover:underline">
              Ordering FAQ
            </Link>
          </p>
        </div>
      </section>
      ) : null}

      {!copy.focusedArticle ? (
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-primary mb-4">Delivered across the United States</h2>
        <p className="text-slate-600 mb-5 max-w-3xl leading-relaxed">
          These gift boxes ship to a US address. Family in another state can open the same dry fruits, sweets, or chocolates you chose here.
        </p>
        <ul className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <li key={city.slug}>
              <Link
                href={cityNavHref(city)}
                className="inline-flex rounded-full bg-slate-50 border border-slate-200 px-4 py-2 text-sm font-medium text-primary hover:text-nav"
              >
                Gifts to {city.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      ) : null}

      {!copy.focusedArticle ? (
      <section className="max-w-7xl mx-auto px-4 pb-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 md:flex md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-primary mb-2">{copy.otherOccasion.label}</h2>
            <p className="text-slate-600 leading-relaxed max-w-2xl">{copy.otherOccasion.text}</p>
          </div>
          <Link
            href={copy.otherOccasion.href}
            className="mt-4 md:mt-0 inline-flex shrink-0 px-5 py-3 rounded-lg bg-primary text-white font-semibold hover:opacity-90"
          >
            {copy.otherOccasion.label}
          </Link>
        </div>
      </section>
      ) : null}

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-primary mb-4">
          {copy.faqHeading ?? "Frequently asked questions"}
        </h2>
        <div className="space-y-3">
          {copy.faqs.map((faq) => (
            <details key={faq.q} className="border border-slate-200 rounded-lg p-5 bg-white group">
              <summary className="font-semibold text-primary cursor-pointer list-none flex justify-between items-start gap-4">
                <h3 className="m-0 text-base font-semibold text-primary">{faq.q}</h3>
                <span className="text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none shrink-0">
                  +
                </span>
              </summary>
              <p className="text-slate-600 mt-3 leading-relaxed">
                {applyInlineLinks(faq.a, copy.introLinks, budget)}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
