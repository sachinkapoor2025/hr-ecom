import Link from "next/link";
import { locationSeoKeywords, type SeoLocation } from "@/lib/content/seo-data";
import {
  CHRISTMAS_CATEGORY_LINKS,
  christmasCatalog,
  christmasDelivery,
  christmasFaqs,
  christmasIntro,
} from "@/lib/content/location-christmas";
import { locationEditorialLinks } from "@/lib/contextual-links";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";
import { whatsappChatUrl } from "@/lib/site";

function displayName(location: SeoLocation): string {
  if (location.region === "state") return location.name;
  if (location.state) return `${location.name}, ${location.state}`;
  return location.name;
}

export function buildLocationContent(location: SeoLocation) {
  const place = displayName(location);
  const local = location.isCaliforniaWarehouse
    ? "Our United States team packs West Coast orders."
    : `${place} deliveries use the same domestic network as the rest of the country.`;
  const delivery = christmasDelivery(location.slug, place, location.isCaliforniaWarehouse);

  return {
    headline: `Send Christmas Gifts to ${place}`,
    intro: christmasIntro(location.slug, place, local),
    delivery,
    faqs: christmasFaqs(location.slug, place),
  };
}

interface Props {
  location: SeoLocation;
}

export function SeoLocationLanding({ location }: Props) {
  const content = buildLocationContent(location);
  const place = displayName(location);
  const catalog = christmasCatalog(place);
  const articleText = [
    ...content.intro,
    ...content.delivery.paragraphs,
    ...content.faqs.map((faq) => faq.a),
  ].join("\n");
  const editorial = locationEditorialLinks(location.slug, articleText);
  const budget = createInlineLinkBudget(editorial.topical.length);

  return (
    <div className="mt-12 pt-10 border-t border-slate-200">
      {location.isCaliforniaWarehouse && (
        <div className="mb-8 rounded-xl bg-nav/5 border border-nav/20 px-5 py-4 text-sm text-slate-700">
          <strong className="text-nav">Packed in the United States:</strong> Christmas gifts for {place} are
          packed by our US team and shipped as domestic parcels.
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-10 xl:gap-12 items-start">
        <article className="lg:col-span-2 space-y-8 text-slate-700 leading-relaxed">
          <header>
            <h2 className="text-2xl font-bold text-primary mb-4">{content.headline}</h2>
            {content.intro.map((p, i) => (
              <p key={i} className="mb-4">
                {applyInlineLinks(p, editorial.topical, budget)}
              </p>
            ))}
          </header>

          <section>
            <h3 className="text-xl font-semibold text-primary mb-3">{catalog.heading}</h3>
            {catalog.paragraphs.map((p) => (
              <p key={p} className="mb-3">
                {applyInlineLinks(p, editorial.topical, budget)}
              </p>
            ))}
          </section>

          <section>
            <h3 className="text-xl font-semibold text-primary mb-3">{content.delivery.heading}</h3>
            {content.delivery.paragraphs.map((p, i) => (
              <p key={i} className="mb-3">
                {applyInlineLinks(p, editorial.topical, budget)}
              </p>
            ))}
          </section>

          <section>
            <h3 className="text-xl font-semibold text-primary mb-3">Christmas gift searches for {place}</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {locationSeoKeywords(location).map((kw) => (
                <li key={kw} className="bg-white border border-slate-200 rounded-full px-3 py-1 text-slate-600">
                  {kw}
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="space-y-6">
          <section className="bg-slate-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-primary mb-4">Shop Christmas gifts for {place}</h3>
            <ul className="space-y-3 text-sm">
              {CHRISTMAS_CATEGORY_LINKS.map((cat) => (
                <li key={cat.href}>
                  <Link href={cat.href} className="font-medium text-nav hover:underline">
                    {cat.label}
                  </Link>
                  <p className="text-slate-500 mt-0.5">{cat.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-nav text-white rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-2">Order Christmas gifts to {place}</h3>
            <p className="text-sm text-white/90 mb-4">Need help with address or delivery timing? We respond on WhatsApp and email.</p>
            <div className="flex flex-wrap gap-3 text-sm">
              <a href={whatsappChatUrl(`Hi, I want to send gifts to ${place}.`)} target="_blank" rel="noopener noreferrer" className="border border-white/60 px-4 py-2 rounded-lg hover:bg-white/10">
                WhatsApp
              </a>
            </div>
          </section>
        </aside>
      </div>

      <section className="mt-10 pt-8 border-t border-slate-200">
        <h2 className="text-xl font-semibold text-primary mb-6">Frequently asked questions — Christmas gifts to {place}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {content.faqs.map((faq) => (
            <div key={faq.q} className="bg-white border border-slate-100 rounded-xl p-5">
              <h3 className="font-semibold text-primary text-sm mb-2">{faq.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {applyInlineLinks(faq.a, editorial.topical, budget)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {editorial.cycle || editorial.extras.length > 0 ? (
        <section className="mt-10 p-6 bg-slate-50 rounded-xl text-sm">
          <h2 className="font-semibold text-primary mb-3">Also send Christmas gifts nearby</h2>
          {editorial.cycle ? (
            <Link href={editorial.cycle.href} className="text-nav hover:underline">
              {editorial.cycle.phrase}
            </Link>
          ) : null}
          {editorial.extras.length > 0 ? (
            <p className={editorial.cycle ? "mt-3" : undefined}>
              Also see{" "}
              {editorial.extras.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? (index === editorial.extras.length - 1 ? " and " : ", ") : null}
                  <Link href={link.href} className="text-nav hover:underline">
                    {link.phrase}
                  </Link>
                </span>
              ))}
              .
            </p>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
