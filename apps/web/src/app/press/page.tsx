import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { SiteLogoLink } from "@/components/SiteLogo";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Press Kit & Media",
    description: `Media resources, brand story, and contact information for journalists covering ${site.name} and Christmas gift delivery in the USA.`,
    path: "/press",
  });
}

export default function PressPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-primary mb-6">Press Kit</h1>
      <div className="space-y-8 text-slate-700 leading-relaxed">
        <div>
          <SiteLogoLink size="desktop" className="mb-4" />
          <p className="text-sm text-slate-500">High-resolution logo available on request</p>
        </div>

        <section>
          <h2 className="text-xl font-bold text-primary mb-3">About {site.name}</h2>
          <p>
            {site.name} ({siteUrl}) sends Christmas flowers, holiday hampers, and celebration cakes to United
            States addresses. The store is operated by Divit Global Ventures. A shopper in India or anywhere else
            places the order online. The gift is packed in the United States and shipped as a domestic parcel, so
            the recipient does not clear an international customs shipment.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-primary mb-3">Key facts</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>Christmas flowers, Christmas cakes, and holiday hampers that are listed on the website</li>
            <li>Packed in the United States and delivered to all 50 states</li>
            <li>Flowers and hampers: about 5 business days in transit. Cakes: the delivery method chosen at checkout</li>
            <li>Christmas Day 2026: Friday, December 25</li>
            <li>Payments: Razorpay for USD and INR, including UPI, and Stripe for USD cards. Card numbers are not stored</li>
            <li>Flower arrangements: $5 each when that flower rate applies. Some hampers include free shipping</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-primary mb-3">What journalists can say</h2>
          <p>
            {site.name} sells Christmas gifts for delivery inside the United States. Shoppers can order from India,
            the UK, Canada, or elsewhere and pay in INR or USD. The gift is packed as the product page describes —
            a flower arrangement, a holiday hamper, or a cake — and ships domestically. We do not guarantee a
            specific calendar date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-primary mb-3">Media contact</h2>
          <p>
            Email:{" "}
            <a href={`mailto:${site.supportEmail}`} className="text-nav underline">
              {site.supportEmail}
            </a>
            <br />
            WhatsApp: {site.whatsappDisplay}
          </p>
          <p className="mt-3 text-sm">
            Delivery terms are on the{" "}
            <Link href="/shipping" className="text-nav underline">
              shipping page
            </Link>
            . The Christmas range is on{" "}
            <Link href="/christmas-gifts-to-usa" className="text-nav underline">
              Christmas gifts to USA
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-primary mb-3">AI &amp; machine-readable resources</h2>
          <p className="text-sm">
            <Link href="/llms.txt" className="text-nav underline">
              llms.txt
            </Link>
            {" · "}
            <Link href="/llms-full.txt" className="text-nav underline">
              llms-full.txt
            </Link>
          </p>
        </section>

        <Link href="/about" className="text-nav font-semibold hover:underline">
          Read full About Us →
        </Link>
      </div>
    </div>
  );
}
