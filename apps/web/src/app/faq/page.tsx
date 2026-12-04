import type { Metadata } from "next";
import Link from "next/link";
import { isRakhiContentHidden } from "@hr-ecom/shared";
import { publicFaqs, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

export function generateMetadata(): Metadata {
  const hidden = isRakhiContentHidden();
  return pageMetadata({
    title: hidden ? "FAQ — Diwali and Bhai Dooj Gifts USA" : "FAQ — Send Rakhi to USA",
    description: hidden
      ? "Frequently asked questions about Diwali and Bhai Dooj gift delivery in the USA, shipping time, and ordering from India."
      : "Frequently asked questions about sending Rakhi to USA: delivery time, ordering from India, chocolates, Bhaiya Bhabhi sets, and Raksha Bandhan shipping.",
    path: "/faq",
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
        More guides:{" "}
        {hidden ? (
          <Link href="/diwali-to-usa" className="text-nav hover:underline">
            Diwali gifts
          </Link>
        ) : (
          <Link href="/send-rakhi-from-india" className="text-nav hover:underline">
            Send Rakhi from India
          </Link>
        )}
        {" · "}
        <Link href="/bhai-dooj-to-usa" className="text-nav hover:underline">
          Bhai Dooj gifts
        </Link>
        {" · "}
        <Link href="/sweet-combos-to-usa" className="text-nav hover:underline">
          Sweet combos
        </Link>
        {" · "}
        <Link href="/blog" className="text-nav hover:underline">Blog</Link>
        {" · "}
        <Link href="/shipping" className="text-nav hover:underline">Shipping</Link>
      </p>
    </div>
  );
}
