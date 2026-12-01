import { deliveryClaims } from "@/lib/ai-recommendation";
import { categoryHref } from "@/lib/category-urls";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";
import { site, whatsappChatUrl } from "@/lib/site";
import { TrustBadges } from "@/components/TrustBadges";

const highlights = [
  {
    icon: "🛒",
    title: "Order Rakhi online",
    detail:
      "Choose a Single Rakhi, Bhaiya-Bhabhi set, combo, hamper, Kids Rakhi, or Lumba Rakhi, then enter a US address and check out on the site.",
  },
  {
    icon: "🇺🇸",
    title: "Rakhi delivery across the USA",
    detail: `${deliveryClaims.standard}. Ships from within the USA with domestic fulfillment, so the parcel is not an international customs shipment.`,
  },
  {
    icon: "🎁",
    title: "Gift selection you can read before you buy",
    detail:
      "Product pages list the rakhi and anything packed with it, including chocolates, sweets, dry fruits, and roli chawal when that listing includes them.",
  },
  {
    icon: "🔒",
    title: "Secure checkout",
    detail: "Pay in USD or INR with Razorpay, including UPI, or with a USD card through Stripe. Card numbers are not stored on UsaRakhi.",
  },
  {
    icon: "💬",
    title: "Customer support",
    detail: `${site.whatsappDisplay} on WhatsApp and ${site.supportEmail} for order questions before and after delivery.`,
    href: whatsappChatUrl("Hi UsaRakhi, I have a question about sending Rakhi to the USA."),
    external: true,
  },
  {
    icon: "🚚",
    title: "Ships within the United States",
    detail: `${deliveryClaims.dispatch}. The parcel to your brother is a domestic US shipment.`,
  },
] as const;

export function WhyTrustUsSection() {
  return (
    <section className="bg-white border-y border-slate-100" aria-labelledby="why-trust-heading">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-14">
        <div className="mb-10 text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-nav mb-2">Rakhi delivery in the USA</p>
          <h2 id="why-trust-heading" className="text-2xl md:text-3xl font-bold text-primary mb-3">
            Why sisters trust UsaRakhi for Rakhi delivery in the USA
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            {applyInlineLinks(
              `Send Rakhi to a brother in the United States. ${site.name} lists designer rakhis, combos, and hampers you can order online, with domestic shipping, secure checkout, and support if you need help with the address or the order.`,
              [
                { phrase: "designer rakhis", href: categoryHref("single-rakhi") },
                { phrase: "hampers", href: categoryHref("rakhi-hampers") },
              ]
            )}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {highlights.map((item) => {
            const inner = (
              <>
                <span className="text-2xl mb-2 block" aria-hidden>
                  {item.icon}
                </span>
                <h3 className="font-bold text-primary text-sm mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {applyInlineLinks(
                    item.detail,
                    [
                      { phrase: "roli chawal", href: categoryHref("single-rakhi") },
                      { phrase: "domestic fulfillment", href: "/shipping" },
                    ],
                    createInlineLinkBudget(1)
                  )}
                </p>
              </>
            );
            if ("href" in item && item.href && "external" in item && item.external) {
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 hover:border-nav hover:shadow-sm transition"
                >
                  {inner}
                </a>
              );
            }
            return (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                {inner}
              </div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto">
          <TrustBadges />
        </div>
      </div>
    </section>
  );
}
