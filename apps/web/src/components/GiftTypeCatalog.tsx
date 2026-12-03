import type { Metadata } from "next";
import type { Product } from "@hr-ecom/shared";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HomeProductCard } from "@/components/HomeProductCard";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { pageMetadata } from "@/lib/seo";

export function giftTypeProducts(categorySlug: string): Product[] {
  return loadPicturedOrangeCountyOccasionProducts().filter((product) => product.categorySlug === categorySlug);
}

export function giftTypeMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords: string;
}): Metadata {
  return pageMetadata(input);
}

export function GiftTypeCatalog({
  title,
  intro,
  breadcrumb,
  products,
}: {
  title: string;
  intro: string;
  breadcrumb: string;
  products: Product[];
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: breadcrumb }]} />
      <h1 className="mt-6 text-3xl font-bold text-primary">{title}</h1>
      <p className="mt-3 max-w-3xl text-slate-600 leading-relaxed">{intro}</p>
      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-slate-600">These gifts are not available to load right now.</p>
      )}
    </div>
  );
}
