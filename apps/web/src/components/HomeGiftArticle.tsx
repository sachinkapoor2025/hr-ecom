import Link from "next/link";
import type { ReactNode } from "react";
import { homePageArticle } from "@/lib/content/document-pages";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";

const GIFT_CATEGORY_LINKS = {
  Flowers: "/flower-to-usa",
  Cakes: "/cakes-to-usa",
  Hampers: "/hampers-to-usa",
} as const;

function GiftCatalogItem({
  item,
  linked,
}: {
  item: string;
  linked: (text: string) => ReactNode;
}) {
  const match = /^(Flowers|Cakes|Hampers):\s+([\s\S]*)$/.exec(item);
  if (!match) return <>{linked(item)}</>;
  const label = match[1] as keyof typeof GIFT_CATEGORY_LINKS;
  return (
    <>
      <Link href={GIFT_CATEGORY_LINKS[label]} className="font-semibold text-primary hover:underline">
        {label}
      </Link>
      {": "}
      {linked(match[2])}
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
          <h2 className="text-2xl font-bold text-primary">{section.heading}</h2>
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
        <h2 className="text-2xl font-bold text-primary">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-3">
          {homePageArticle.faqs.map((faq) => (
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
    </article>
  );
}
