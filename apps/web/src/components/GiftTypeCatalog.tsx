import Link from "next/link";
import type { Metadata } from "next";
import type { Product } from "@hr-ecom/shared";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HomeProductCard } from "@/components/HomeProductCard";
import { JsonLd } from "@/components/JsonLd";
import type { GiftTypePageCopy } from "@/lib/content/gift-type-pages";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export function giftTypeProducts(categorySlug: string): Product[] {
  return loadPicturedOrangeCountyOccasionProducts().filter((product) => product.categorySlug === categorySlug);
}

export function giftTypeMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords: string;
}): Metadata {
  return pageMetadata({ ...input, absoluteTitle: true });
}

export function GiftTypeCatalog({
  copy,
  products,
}: {
  copy: GiftTypePageCopy;
  products: Product[];
}) {
  const budget = createInlineLinkBudget(40);
  const links = copy.links ?? [];
  const linked = (text: string) => applyInlineLinks(text, links, budget);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/products" },
            { name: copy.breadcrumb, path: copy.path },
          ]),
          faqJsonLd(copy.faqs),
        ]}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/products" },
          { label: copy.breadcrumb },
        ]}
      />
      <h1 className="mt-6 text-3xl font-bold text-primary">{copy.h1}</h1>
      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-slate-600">These gifts are not available to load right now.</p>
      )}

      <div className="mt-12 max-w-3xl space-y-4 text-slate-700 leading-relaxed">
        {copy.paragraphs.map((paragraph) => (
          <p key={paragraph}>{linked(paragraph)}</p>
        ))}
      </div>

      {copy.sections.map((section) => (
        <section key={section.heading} className="mt-10 max-w-3xl">
          <h2 className="text-2xl font-bold text-primary">{section.heading}</h2>
          <div className="mt-3 space-y-4 text-slate-700 leading-relaxed">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{linked(paragraph)}</p>
            ))}
            {section.items && section.items.length > 0 ? (
              <ul className="list-disc space-y-2 pl-5">
                {section.items.map((item) => (
                  <li key={item}>{linked(item)}</li>
                ))}
              </ul>
            ) : null}
            {section.afterItems?.map((paragraph) => (
              <p key={paragraph}>{linked(paragraph)}</p>
            ))}
          </div>
        </section>
      ))}

      <div className="mt-8 flex flex-wrap gap-2">
        {copy.related.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary hover:border-nav hover:text-nav"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-primary">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-3">
          {copy.faqs.map((faq) => (
            <details key={faq.q} className="rounded-lg border border-slate-200 bg-white p-5 group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-primary">
                <h3 className="m-0 text-base font-semibold text-primary">{faq.q}</h3>
                <span className="shrink-0 text-xl leading-none text-slate-400 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{linked(faq.a)}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
