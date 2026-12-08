import type { Metadata } from "next";
import Link from "next/link";
import { cityNavHref, site, usCityLinks } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { sheetPage } from "@/lib/content/seo-sheet";
import { pageMetadata, canonical } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import {
  ORANGE_COUNTY_CAKE_NEXT_DAY_USD,
  ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD,
  ORANGE_COUNTY_CAKE_SECOND_DAY_USD,
  ORANGE_COUNTY_FLOWER_SHIPPING_USD,
  ORANGE_COUNTY_HAMPER_SHIPPING_USD,
  USARAKHI_MIN_ORDER_USD,
} from "@hr-ecom/shared";

export const metadata: Metadata = pageMetadata({
  ...sheetPage("/shipping"),
  path: "/shipping",
  absoluteTitle: true,
});

const hamperRates = [
  { sku: "TFCC2608", name: "Festive Flavors Collection" },
  { sku: "TFCC2609", name: "Festive Flavors & Gold" },
  { sku: "TFWGC2616", name: "Happy Candy Box" },
  { sku: "TFWGC2617", name: "The Ultimate Chocolate Treat" },
  { sku: "TFWGC2619", name: "Gourmet Bliss Gift Basket" },
] as const;

function money(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

function shippingPolicyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Shipping policy",
    description:
      "Processing time, delivery estimates, and shipping charges for UsaRakhi gifts delivered inside the United States.",
    url: canonical("/shipping"),
  };
}

export default function ShippingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <PageBreadcrumb current="Shipping" />
      <JsonLd data={shippingPolicyJsonLd()} />
      <h1 className="text-3xl font-bold text-primary mb-6">Shipping Policy</h1>
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p>
          {site.name} ships Christmas flowers, holiday hampers, celebration cakes, and other gifts to all 50 United
          States. Orders are packed in the United States and sent as domestic parcels, so the recipient does not
          clear an international customs shipment. Family ordering from India or anywhere else enters a US delivery
          address at checkout. Christmas Day 2026 is Friday, December 25. Order several business days ahead, because
          carriers are busy in December and a winter storm or a holiday closure can move an arrival.
        </p>

        <h2 className="text-xl font-bold text-primary">Processing time</h2>
        <p>
          Most orders are prepared on the same business day or the next business day. Weekends are not processing
          days. The estimated arrival date at checkout includes this packing time plus the transit time for the
          method you select.
        </p>

        <h2 className="text-xl font-bold text-primary">Delivery estimates</h2>
        <p>
          The same estimate applies in every US state and city, including California, New York, Texas, Florida,
          and New Jersey. The date you pick on a product page is the day you would like the gift to arrive. A
          carrier can still reach a little earlier or later, and a rural route or a missing apartment number can
          add time.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Flowers, hampers, combos, and other gifts</strong> — the earliest date is about 5 business days
            after the order leaves our team. Shipping for that gift is shown in the cart.
          </li>
          <li>
            <strong>Cakes</strong> — choose next-business-day delivery, second-business-day delivery, or delivery on
            Saturday. The charge for that choice is shown on the calendar and added at checkout.
          </li>
          <li>
            Saturday and Sunday are unavailable, except Saturday cake delivery. U.S. holidays are unavailable.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-primary">Shipping charges</h2>
        <p>
          Free shipping is shown only when it applies. The product page, cart, and checkout use these same rates.
          A cart with more than one type of gift adds each applicable charge.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-slate-200 rounded-lg">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left p-3 border-b">Product</th>
                <th className="text-left p-3 border-b">Shipping charge</th>
                <th className="text-left p-3 border-b">Delivery</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="p-3 font-medium">UsaRakhi gifts</td>
                <td className="p-3">
                  Free at {money(USARAKHI_MIN_ORDER_USD)} or more. Below that, the difference is added as shipping.
                </td>
                <td className="p-3">5 business days in transit</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="p-3 font-medium">Flowers and bouquets</td>
                <td className="p-3">{money(ORANGE_COUNTY_FLOWER_SHIPPING_USD)} per arrangement</td>
                <td className="p-3">5 business days in transit</td>
              </tr>
              {hamperRates.map((hamper) => {
                const amount = ORANGE_COUNTY_HAMPER_SHIPPING_USD[hamper.sku] ?? 0;
                return (
                  <tr key={hamper.sku} className="border-b border-slate-100">
                    <td className="p-3 font-medium">{hamper.name}</td>
                    <td className="p-3">{amount === 0 ? "Free shipping" : `${money(amount)} per hamper`}</td>
                    <td className="p-3">5 business days in transit</td>
                  </tr>
                );
              })}
              <tr>
                <td className="p-3 font-medium">Cakes</td>
                <td className="p-3">
                  Chosen with the delivery date, per cake: next business day {money(ORANGE_COUNTY_CAKE_NEXT_DAY_USD)},
                  second business day {money(ORANGE_COUNTY_CAKE_SECOND_DAY_USD)}, Saturday{" "}
                  {money(ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD)}.
                </td>
                <td className="p-3">The cake method you select</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Cake delivery is a separate charge. It is added on top of any flower or hamper shipping in the same
          order, and it is not covered by the UsaRakhi {money(USARAKHI_MIN_ORDER_USD)} free-shipping rule.
        </p>

        <h2 className="text-xl font-bold text-primary">Holiday and peak-season delays</h2>
        <p>
          Christmas, New Year, and Valentine&apos;s week are busy for carriers. A winter storm or a holiday
          closure can move an arrival past the usual estimate. Order several business days before the date that
          matters. Christmas Day is December 25, New Year&apos;s Day is January 1, and Valentine&apos;s Day is
          February 14.
        </p>

        <h2 className="text-xl font-bold text-primary">Order tracking</h2>
        <p>
          After the parcel is handed to the carrier, tracking is sent to the email used at checkout. You can also
          open{" "}
          <Link href="/account" className="text-nav font-semibold hover:underline">
            My Account
          </Link>{" "}
          with that email. If a tracking update is unclear,{" "}
          <Link href="/contact" className="text-nav font-semibold hover:underline">
            contact us
          </Link>{" "}
          with the order number.
        </p>

        <h2 className="text-xl font-bold text-primary">Where we deliver</h2>
        <p>Delivery is to United States addresses only. Popular destinations include:</p>
        <ul className="flex flex-wrap gap-2">
          {usCityLinks.map((city) => (
            <li key={city.slug}>
              <Link href={cityNavHref(city)} className="text-sm text-nav hover:underline">
                {city.label}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          Shop{" "}
          <Link href="/valentines-day-gifts-to-usa" className="text-nav font-semibold hover:underline">
            Valentine&apos;s gifts
          </Link>
          ,{" "}
          <Link href="/christmas-gifts-to-usa" className="text-nav font-semibold hover:underline">
            Christmas gifts
          </Link>
          , or{" "}
          <Link href="/new-year-gifts-to-usa" className="text-nav font-semibold hover:underline">
            New Year gifts
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
