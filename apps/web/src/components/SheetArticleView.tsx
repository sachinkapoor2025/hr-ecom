import type { SheetArticle } from "@/lib/content/sheet-articles";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";

/** Renders a document article and only the links that article names. */
export function SheetArticleView({ article }: { article: SheetArticle }) {
  const budget = createInlineLinkBudget(Math.max(article.links.length, 1));
  const linked = (text: string) => applyInlineLinks(text, article.links, budget);

  return (
    <article className="max-w-3xl space-y-8 text-slate-700 leading-relaxed">
      {article.paragraphs.map((paragraph) => (
        <p key={paragraph}>{linked(paragraph)}</p>
      ))}
      {article.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-2xl font-bold text-primary">{section.heading}</h2>
          <div className="mt-3 space-y-4">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{linked(paragraph)}</p>
            ))}
            {section.items.length > 0 ? (
              <ul className="list-disc space-y-2 pl-5">
                {section.items.map((item) => (
                  <li key={item}>{linked(item)}</li>
                ))}
              </ul>
            ) : null}
            {section.afterItems.map((paragraph) => (
              <p key={paragraph}>{linked(paragraph)}</p>
            ))}
          </div>
        </section>
      ))}
      {article.faqs.length > 0 ? (
        <section>
          <h2 className="text-2xl font-bold text-primary">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-3">
            {article.faqs.map((faq) => (
              <details key={faq.q} className="rounded-lg border border-slate-200 bg-white p-5 group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-primary">
                  <h3 className="m-0 text-base font-semibold text-primary">{faq.q}</h3>
                  <span className="shrink-0 text-xl leading-none text-slate-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-slate-600">{linked(faq.a)}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
