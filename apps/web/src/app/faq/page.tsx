import type { Metadata } from "next";
import Link from "next/link";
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
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <PageBreadcrumb current="FAQ" />
      <JsonLd data={faqJsonLd(faqs)} />
      <h1 className="text-3xl font-bold text-primary mb-2">Frequently Asked Questions</h1>
      <p className="text-slate-600 mb-8">
        Answers about sending Christmas gifts to the USA with {site.name}. Flowers and hampers are packed in the
        United States. Christmas Day 2026 is Friday, December 25.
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
