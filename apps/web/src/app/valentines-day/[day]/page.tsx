import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeProductCard } from "@/components/HomeProductCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { productHasListingImage } from "@/lib/product-listing";
import { loadProducts } from "@/lib/product-loader";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";
import { valentinesWeek, valentinesWeekHref } from "@/lib/site";
import {
  getValentineDayPage,
  productsForValentineDay,
  valentineDayPages,
  type ValentineDayPage,
} from "@/lib/valentines-week";
import type { Product } from "@hr-ecom/shared";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export function generateStaticParams() {
  return valentineDayPages().map((day) => ({ day: day.id }));
}

async function loadDayProducts(day: ValentineDayPage): Promise<Product[]> {
  const chocolates = await loadProducts({ category: "chocolate-combos" }).catch(() => [] as Product[]);
  return productsForValentineDay(
    day.id,
    loadPicturedOrangeCountyOccasionProducts(),
    chocolates.filter((product) => product.published !== false && productHasListingImage(product))
  );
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
  const products = await loadDayProducts(day);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Valentine's Day", href: "/valentines-day" },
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
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-3xl font-bold text-primary mb-3">{day.h1}</h1>
      <p className="text-slate-600 mb-8 max-w-3xl">{day.intro}</p>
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
      {products.length > 0 ? (
        <div className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-slate-600">
          Gifts for this day are not available to load right now.{" "}
          <Link href="/valentines-day" className="font-semibold text-nav hover:underline">
            Browse Valentine's Day gifts
          </Link>
          .
        </p>
      )}
    </div>
  );
}
