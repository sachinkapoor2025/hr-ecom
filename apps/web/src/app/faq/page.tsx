import type { Metadata } from "next";
import Link from "next/link";
import { isRakhiContentHidden } from "@hr-ecom/shared";
import { publicFaqs, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { sheetPage } from "@/lib/content/seo-sheet";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

export function generateMetadata(): Metadata {
  return pageMetadata({
    ...sheetPage("/faq"),
    path: "/faq",
    absoluteTitle: true,
  });
}

export default function FaqPage() {
  const faqs = publicFaqs();
  const hidden = isRakhiContentHidden();
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <PageBreadcrumb current="FAQ" />
      <JsonLd data={faqJsonLd(faqs)} />
      <h1 className="text-3xl font-bold text-primary mb-2">Frequently Asked Questions</h1>
      <p className="text-slate-600 mb-8">
        {hidden
          ? `Answers about Diwali and Bhai Dooj gift delivery in the USA with ${site.name}.`
          : `Everything you need to know about sending Rakhi to USA with ${site.name}.`}
      </p>
      <div className="space-y-4">
        {faqs.map((f) => (
          <details key={f.q} className="border border-slate-200 rounded-lg p-5 bg-white group">
            <summary className="font-semibold text-primary cursor-pointer list-none flex justify-between items-start gap-4">
              <span>{f.q}</span>
              <span className="text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
            </summary>
            <p className="text-slate-600 mt-3 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-10 text-sm text-slate-500">
        Shop:{" "}
        <Link href="/flower-to-usa" className="text-nav hover:underline">
          Flowers
        </Link>
        {" · "}
        <Link href="/cakes-to-usa" className="text-nav hover:underline">
          Cakes
        </Link>
        {" · "}
        <Link href="/hampers-to-usa" className="text-nav hover:underline">
          Hampers
        </Link>
      </p>
    </div>
  );
}
