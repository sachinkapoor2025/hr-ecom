import Link from "next/link";
import type { SeasonalPageCopy } from "@/components/SeasonalOccasionLanding";
import { christmasPageCopy, newYearPageCopy, valentinePageCopy } from "@/lib/content/occasion-page-copy";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";

function OccasionCopy({ copy }: { copy: SeasonalPageCopy }) {
  const budget = createInlineLinkBudget(6);
  if (copy.focusedArticle) {
    return (
      <section className="mb-10 border-b border-slate-200 pb-10" aria-labelledby={`${copy.tone}-location-copy`}>
        <p className="text-sm font-semibold uppercase tracking-wide text-nav">{copy.eyebrow}</p>
        <h2 id={`${copy.tone}-location-copy`} className="mt-1 text-2xl font-bold text-primary md:text-3xl">
          <Link href={copy.path} className="hover:text-nav">
            {copy.h1}
          </Link>
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          {copy.dateLabel}: {copy.dateValue}. {copy.dateNote}
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">{copy.lead}</p>
        <Link href={copy.path} className="mt-3 inline-flex text-sm font-semibold text-nav hover:underline">
          See the {copy.breadcrumb} collection
        </Link>
      </section>
    );
  }
  return (
    <section className="mb-10 border-b border-slate-200 pb-10" aria-labelledby={`${copy.tone}-location-copy`}>
      <p className="text-sm font-semibold uppercase tracking-wide text-nav">{copy.eyebrow}</p>
      <h2 id={`${copy.tone}-location-copy`} className="mt-1 text-2xl font-bold text-primary md:text-3xl">
        {copy.h1}
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        {copy.dateLabel}: {copy.dateValue}. {copy.dateNote}
      </p>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">{copy.lead}</p>
      <div className="mt-4 max-w-3xl space-y-3 leading-relaxed text-slate-700">
        {copy.intro.map((paragraph) => (
          <p key={paragraph}>{applyInlineLinks(paragraph, copy.introLinks, budget)}</p>
        ))}
      </div>
      {copy.stories?.map((story) => (
        <div key={story.id} className="mt-8 max-w-3xl">
          <h3 className="text-xl font-semibold text-primary">{story.heading}</h3>
          <div className="mt-3 space-y-3 leading-relaxed text-slate-700">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{applyInlineLinks(paragraph, copy.introLinks, budget)}</p>
            ))}
          </div>
          {story.points && story.points.length > 0 ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {story.points.map((point) => (
                <article key={point.title} className="rounded-xl border border-slate-200 bg-white p-4">
                  <h4 className="font-semibold text-primary">{point.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {applyInlineLinks(point.text, copy.introLinks, budget)}
                  </p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      ))}
      {copy.faqs.length > 0 ? (
        <div className="mt-8 max-w-3xl">
          <h3 className="text-xl font-semibold text-primary">{copy.faqHeading ?? "Questions"}</h3>
          <dl className="mt-3 space-y-4">
            {copy.faqs.map((faq) => (
              <div key={faq.q}>
                <dt className="font-semibold text-primary">{faq.q}</dt>
                <dd className="mt-1 leading-relaxed text-slate-600">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </section>
  );
}

/** Written Christmas, New Year, and Valentine's page copy. Product grids stay on their own pages. */
export function LocationOccasionCopy() {
  return (
    <div className="mb-10">
      <OccasionCopy copy={christmasPageCopy} />
      <OccasionCopy copy={newYearPageCopy} />
      <OccasionCopy copy={valentinePageCopy} />
    </div>
  );
}
