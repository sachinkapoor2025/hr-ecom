import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata, contactPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "./ContactForm";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Contact Us — Gift Delivery Support",
    description: `Contact ${site.name} about flowers, cakes, hampers, Christmas, New Year, and Valentine's gifts. Email ${site.supportEmail} or WhatsApp ${site.whatsappDisplay}.`,
    path: "/contact",
  });
}

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageJsonLd()} />
      <div className="max-w-3xl mx-auto px-4 pt-8">
        <PageBreadcrumb current="Contact" />
      </div>
      <ContactForm />
      <section className="max-w-3xl mx-auto px-4 pb-12 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-primary mb-3">What to include in your message</h2>
        <p className="mb-4">
          The form reaches the {site.name} team for flowers, cakes, gourmet hampers, and festive gifts, including
          Christmas, New Year, and Valentine&apos;s Day. Include your name, the email used at checkout, the order
          number if you have one, and the United States city where the gift should arrive.
        </p>
        <h3 className="text-lg font-semibold text-primary mb-2">We can help with</h3>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li>Choosing a flower arrangement, cake, hamper, or festive gift</li>
          <li>Shipping charges, including the separate delivery charge for cakes</li>
          <li>Changing an order before it is dispatched</li>
          <li>Reading a tracking update after the parcel has shipped inside the USA</li>
          <li>Damaged or incorrect items — write within 48 hours of delivery and include photos</li>
        </ul>
        <p className="text-sm">
          Delivery rules are on the{" "}
          <Link href="/shipping" className="text-nav font-semibold hover:underline">
            shipping policy
          </Link>
          . Gift ideas are on{" "}
          <Link href="/christmas-gifts-to-usa" className="text-nav font-semibold hover:underline">
            Christmas
          </Link>
          ,{" "}
          <Link href="/new-year-gifts-to-usa" className="text-nav font-semibold hover:underline">
            New Year
          </Link>
          , and{" "}
          <Link href="/valentines-day-gifts-to-usa" className="text-nav font-semibold hover:underline">
            Valentine&apos;s Day
          </Link>
          .
        </p>
      </section>
    </>
  );
}
