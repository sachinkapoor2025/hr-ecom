import type { ReactNode } from "react";
import Link from "next/link";
import { homePageArticle } from "@/lib/content/document-pages";
import { applyInlineLinks, createInlineLinkBudget, standardInlineLinkClass } from "@/lib/inline-links";
import { ExclusiveFaq } from "@/components/ExclusiveFaq";

const CATALOG_HEADINGS: Record<string, string> = {
  Flowers: "/flower-to-usa",
  Cakes: "/cakes-to-usa",
  Hampers: "/hampers-to-usa",
};

function GiftCatalogItem({
  item,
  linked,
}: {
  item: string;
  linked: (text: string) => ReactNode;
}) {
  const match = item.match(/^(Flowers|Cakes|Hampers):\s*(.*)$/);
  if (!match) return <>{linked(item)}</>;
  const heading = match[1];
  const href = CATALOG_HEADINGS[heading];
  if (!href) return <>{linked(item)}</>;
  return (
    <>
      <Link href={href} className={standardInlineLinkClass}>
        {heading}
      </Link>
      : {linked(match[2] ?? "")}
    </>
  );
}

export function HomeGiftArticle() {
  const budget = createInlineLinkBudget(40);
  const linked = (text: string) => applyInlineLinks(text, homePageArticle.links, budget);

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <div className="space-y-4 text-slate-700 leading-relaxed">
        {homePageArticle.paragraphs.map((paragraph) => (
          <p key={paragraph}>{linked(paragraph)}</p>
        ))}
      </div>
      {homePageArticle.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h1 className="text-2xl font-bold text-primary">{section.heading}</h1>
          <div className="mt-3 space-y-4 text-slate-700 leading-relaxed">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{linked(paragraph)}</p>
            ))}
            {section.items ? (
              <ul className="list-disc space-y-2 pl-5">
                {section.items.map((item) => (
                  <li key={item}>
                    <GiftCatalogItem item={item} linked={linked} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}
      <section className="mt-12">
        <h1 className="text-2xl font-bold text-primary">Frequently Asked Questions</h1>
        <ExclusiveFaq
          items={homePageArticle.faqs.map((faq) => ({
            q: faq.q,
            a: linked(faq.a),
          }))}
        />
      </section>
    </article>
  );
}
