import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeProductCard } from "@/components/HomeProductCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { breadcrumbJsonLd, faqJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";
import { valentinesWeek, valentinesWeekHref } from "@/lib/site";
import {
  getValentineDayPage,
  productsForValentineDay,
  valentineDayPages,
  type ValentineDayPage,
} from "@/lib/valentines-week";
import {
  ORANGE_COUNTY_CAKE_NEXT_DAY_USD,
  ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD,
  ORANGE_COUNTY_CAKE_SECOND_DAY_USD,
  ORANGE_COUNTY_FLOWER_SHIPPING_USD,
} from "@hr-ecom/shared";
import type { Product } from "@hr-ecom/shared";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export function generateStaticParams() {
  return valentineDayPages().map((day) => ({ day: `${day.id}-to-usa` }));
}

function loadDayProducts(day: ValentineDayPage): Product[] {
  return productsForValentineDay(day.id, loadPicturedOrangeCountyOccasionProducts());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ day: string }>;
}): Promise<Metadata> {
  const day = getValentineDayPage((await params).day);
  if (!day) return { title: "Valentine's Day" };
  return pageMetadata({
    title: day.title,
    description: day.description,
    path: day.path,
    absoluteTitle: true,
    keywords: `${day.label} gifts to USA, send ${day.label} gifts, Valentine's week gifts USA, UsaRakhi`,
  });
}

export default async function ValentineWeekDayPage({ params }: { params: Promise<{ day: string }> }) {
  const day = getValentineDayPage((await params).day);
  if (!day) notFound();
  const products = loadDayProducts(day);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Valentine's Day", href: "/valentines-day-gifts-to-usa" },
    { label: day.label },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((crumb) => ({ name: crumb.label, path: crumb.href ?? day.path }))),
          itemListJsonLd(
            day.h1,
            products.map((product) => ({ name: product.name, path: `/products/${product.slug}` }))
          ),
          faqJsonLd(day.faqs),
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <p className="text-sm font-semibold uppercase tracking-wide text-nav">{day.dateLabel}</p>
      <h1 className="mt-2 text-3xl font-bold text-primary mb-4">{day.h1}</h1>
      <div className="mb-8 max-w-3xl space-y-3 text-slate-600">
        {day.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          Flower shipping is ${ORANGE_COUNTY_FLOWER_SHIPPING_USD} per arrangement. Hamper shipping is on each
          product, and some hampers ship free. Cakes are charged separately at checkout: Next Day $
          {ORANGE_COUNTY_CAKE_NEXT_DAY_USD}, 2nd Day ${ORANGE_COUNTY_CAKE_SECOND_DAY_USD}, or Saturday Next Day $
          {ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD}.{" "}
          <Link href="/shipping" className="font-semibold text-nav hover:underline">
            Shipping policy
          </Link>
          {" · "}
          <Link href="/valentines-day-gifts-to-usa" className="font-semibold text-nav hover:underline">
            All Valentine&apos;s gifts
          </Link>
          {" · "}
          <Link href="/contact" className="font-semibold text-nav hover:underline">
            Contact
          </Link>
        </p>
      </div>
      <nav aria-label="Valentine's week" className="mb-8">
        <ul className="flex gap-2 overflow-x-auto pb-2">
          {valentinesWeek.map((item) => (
            <li key={item.id} className="shrink-0">
              <Link
                href={valentinesWeekHref(item.id)}
                className={`inline-flex rounded-full border px-4 py-2 text-sm font-semibold ${
                  item.id === day.id
                    ? "border-nav bg-nav text-white"
                    : "border-slate-200 bg-white text-primary hover:border-nav hover:text-nav"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {day.stories.map((story) => (
        <section key={story.heading} className="mb-8 max-w-3xl">
          <h2 className="text-xl font-semibold text-primary">{story.heading}</h2>
          <div className="mt-3 space-y-3 text-slate-600">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
      <h2 className="mb-4 text-xl font-semibold text-primary">Flowers, cakes, and hampers</h2>
      {products.length > 0 ? (
        <div className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-slate-600">
          Gifts for this day are not available to load right now.{" "}
          <Link href="/valentines-day-gifts-to-usa" className="font-semibold text-nav hover:underline">
            Browse Valentine's Day gifts
          </Link>
          .
        </p>
      )}
      <section className="mt-12 max-w-3xl" aria-labelledby="day-faq-heading">
        <h2 id="day-faq-heading" className="text-xl font-semibold text-primary">
          Questions about {day.label}
        </h2>
        <dl className="mt-4 space-y-4">
          {day.faqs.map((faq) => (
            <div key={faq.q}>
              <dt className="font-semibold text-primary">{faq.q}</dt>
              <dd className="mt-1 text-slate-600">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
