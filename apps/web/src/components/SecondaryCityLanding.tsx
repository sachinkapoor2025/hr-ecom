import Link from "next/link";
import type { SecondaryCity } from "@/lib/content/city-delivery-tiers";
import { secondaryCityGiftNote } from "@/lib/content/city-delivery-tiers";
import { CHRISTMAS_CATEGORY_LINKS, christmasFaqs } from "@/lib/content/location-christmas";
import { locationPublicPath } from "@/lib/content/seo-data";
import { locationEditorialLinks } from "@/lib/contextual-links";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";
import { site, whatsappChatUrl } from "@/lib/site";

/** Shared template for secondary /send-gifts-to-{city} pages. Answers stay specific to the city. */
export function buildSecondaryCityFaqs(city: SecondaryCity) {
  const place = `${city.name}, ${city.state}`;
  const faqs = christmasFaqs(city.slug, place);
  return [
    faqs[0],
    {
      q: `How long does Christmas delivery to ${place} take?`,
      a: `Christmas flowers and hampers for ${place} take about 5 business days after dispatch. Cakes use the delivery method chosen at checkout. Nearby coverage is also described on the ${city.nearbyMetroLabel} page.`,
    },
    faqs[2],
    faqs[3],
  ] as const;
}

export function SecondaryCityLanding({ city }: { city: SecondaryCity }) {
  const place = `${city.name}, ${city.state}`;
  const faqs = buildSecondaryCityFaqs(city);
  const intro = `${secondaryCityGiftNote(city.slug, city.name, city.state)} Families in India, the UK, Canada, and worldwide order online. We fulfill from our US operations, so the gift avoids international customs delays.`;
  const shopLine =
    "Shop Christmas flowers, Christmas cakes, and Christmas hampers. Each product page lists what is packed, and checkout shows the shipping amount before you pay.";
  const articleText = [intro, shopLine, ...faqs.map((faq) => faq.a)].join("\n");
  const editorial = locationEditorialLinks(city.slug, articleText, {
    nearby: {
      phrase: `${city.nearbyMetroLabel} gifts delivery`,
      href: locationPublicPath(city.nearbyMetroSlug),
    },
  });
  const budget = createInlineLinkBudget(editorial.topical.length);

  return (
    <div className="mt-12 pt-10 border-t border-slate-200 max-w-3xl space-y-8 text-slate-700 leading-relaxed">
      <section>
        <h2 className="text-2xl font-bold text-primary mb-4">
          Send Christmas Gifts to {place}
        </h2>
        <p className="mb-4">{applyInlineLinks(intro, editorial.topical, budget)}</p>
        <p>{applyInlineLinks(shopLine, editorial.topical, budget)}</p>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-primary mb-3">Christmas delivery to {city.name}</h3>
        <p className="mb-3">
          Flowers and hampers for {place} take about 5 business days after dispatch. Nearby coverage
          is listed on our{" "}
          {editorial.nearby ? (
            <Link href={editorial.nearby.href} className="text-nav font-medium hover:underline">
              {editorial.nearby.phrase}
            </Link>
          ) : (
            <span>{city.nearbyMetroLabel} gifts delivery</span>
          )}{" "}
          page.
          {editorial.cycle ? (
            <>
              {" "}
              Also see{" "}
              <Link href={editorial.cycle.href} className="text-nav font-medium hover:underline">
                {editorial.cycle.phrase}
              </Link>
              .
            </>
          ) : null}
          {editorial.extras.length > 0 ? (
            <>
              {" "}
              Related:{" "}
              {editorial.extras.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? (index === editorial.extras.length - 1 ? " and " : ", ") : null}
                  <Link href={link.href} className="text-nav font-medium hover:underline">
                    {link.phrase}
                  </Link>
                </span>
              ))}
              .
            </>
          ) : null}
        </p>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-primary mb-3">Shop Christmas gifts</h3>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          {CHRISTMAS_CATEGORY_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-nav font-semibold hover:underline">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-primary mb-4">Frequently asked questions — Christmas gifts to {city.name}</h2>
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-primary text-sm mb-1">{f.q}</h3>
              <p className="text-sm text-slate-600">{applyInlineLinks(f.a, editorial.topical, budget)}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-sm">
        Need help?{" "}
        <a
          href={whatsappChatUrl(`Hi! I want to send gifts to ${place}.`)}
          className="text-nav font-semibold hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp {site.name}
        </a>
      </p>
    </div>
  );
}
