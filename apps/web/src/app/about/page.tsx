import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { sheetPage } from "@/lib/content/seo-sheet";
import { shopCategoryHref } from "@/lib/category-urls";
import { site } from "@/lib/site";
import { isRakhiContentHidden } from "@hr-ecom/shared";
import { aboutPageJsonLd, pageMetadata } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";

export function generateMetadata(): Metadata {
  return pageMetadata({
    ...sheetPage("/about"),
    path: "/about",
    absoluteTitle: true,
  });
}

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <PageBreadcrumb current="About" />
      <JsonLd data={aboutPageJsonLd()} />
      <h1 className="text-3xl font-bold text-primary mb-6">About {site.name}</h1>
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p>
          <strong>{site.name}</strong> ({site.domain}) is an online gifting service for people who want to send
          something thoughtful to a loved one in the United States. You can order for family, friends, siblings,
          partners, and anyone else you care about, whether you are in the USA or ordering from another country.
        </p>
        <p>
          Choose a gift, enter the recipient&apos;s United States address, and pay in USD or INR. The gift is packed
          in the United States and shipped as a domestic parcel, so your recipient does not clear an international
          customs shipment. Most flowers and hampers are in transit for about 5 business days after the order leaves
          our team. Cake orders let you choose next-business-day, second-business-day, or next-Saturday delivery at
          checkout, and the price of that option is shown before you pay.
        </p>

        <h2 className="text-xl font-bold text-primary pt-4">Gifts you can send</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <Link href="/flower-to-usa" className="text-nav hover:underline">
              Flowers
            </Link>{" "}
            — bouquets and seasonal arrangements delivered to a US doorstep
          </li>
          <li>
            <Link href="/cakes-to-usa" className="text-nav hover:underline">
              Cakes
            </Link>{" "}
            — celebration cakes, with the delivery option and shipping price shown at checkout
          </li>
          <li>
            <Link href="/hampers-to-usa" className="text-nav hover:underline">
              Gift hampers
            </Link>{" "}
            — gourmet baskets and ready-to-share collections
          </li>
          <li>
            <Link href="/chocolate-combos-to-usa" className="text-nav hover:underline">
              Chocolates
            </Link>{" "}
            and other sweet gifts, where those products are available
          </li>
          <li>
            <Link
              href={isRakhiContentHidden() ? "/products" : "/raksha-bandhan"}
              className="text-nav hover:underline"
            >
              Rakhi
            </Link>{" "}
            for Raksha Bandhan, including{" "}
            <Link href={shopCategoryHref("bhaiya-bhabhi-rakhi")} className="text-nav hover:underline">
              Bhaiya-Bhabhi Rakhi
            </Link>{" "}
            sets
          </li>
          <li>
            <Link href="/combos" className="text-nav hover:underline">
              Gift combos
            </Link>{" "}
            that pair flowers, cakes, and hampers
          </li>
        </ul>

        <h2 className="text-xl font-bold text-primary pt-4">Occasions we help you celebrate</h2>
        <p>
          Send a gift for a birthday, an anniversary, or a day that simply deserves a surprise. Festival collections
          include{" "}
          <Link href="/christmas-gifts-to-usa" className="text-nav hover:underline">
            Christmas
          </Link>
          ,{" "}
          <Link href="/new-year-gifts-to-usa" className="text-nav hover:underline">
            New Year
          </Link>
          ,{" "}
          <Link href="/valentines-day-gifts-to-usa" className="text-nav hover:underline">
            Valentine&apos;s Day
          </Link>
          , and Raksha Bandhan, along with other celebrations through the year. Each product page lists what is packed,
          so you can see the flowers, cake, hamper, or festive gift before you order.
        </p>

        <h2 className="text-xl font-bold text-primary pt-4">How an order works</h2>
        <p>
          Browse the catalog, add the gift to your cart, and enter the recipient&apos;s street address, city, state,
          and ZIP. You can include a personal message at checkout. Pay with Razorpay, including UPI, or with a USD card
          through Stripe. Card numbers are not stored on this site. The cart shows the shipping amount for each gift
          before you pay.
        </p>

        <h2 className="text-xl font-bold text-primary pt-4">Shipping and support</h2>
        <p>
          Gifts ship from within the United States. Details for each gift type are on the{" "}
          <Link href="/shipping" className="text-nav hover:underline">
            shipping page
          </Link>
          . If a delivery arrives damaged or is not what you ordered, write within 48 hours with the order number and
          photos. The{" "}
          <Link href="/returns" className="text-nav hover:underline">
            returns page
          </Link>{" "}
          explains that process.
        </p>
        <p>
          {site.name} is operated by Divit Global Ventures (DGV) with a California fulfillment team. Questions:
          WhatsApp {site.whatsappDisplay}, email {site.supportEmail}, or the{" "}
          <Link href="/contact" className="text-nav hover:underline">
            contact page
          </Link>
          . Read{" "}
          <Link href="/reviews" className="text-nav hover:underline">
            customer reviews
          </Link>{" "}
          from recent deliveries, or use the{" "}
          <Link href="/press" className="text-nav hover:underline">
            press kit
          </Link>{" "}
          for media requests.
        </p>
      </div>
    </div>
  );
}
