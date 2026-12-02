import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { pickBestSellers } from "@hr-ecom/shared";
import { HomeProductCard } from "@/components/HomeProductCard";

export function BestSellersSection({ products }: { products: Product[] }) {
  const bestSellers = pickBestSellers(products, 10);
  if (bestSellers.length === 0) return null;

  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-nav">From paid orders</p>
            <h2 className="text-2xl font-bold text-primary md:text-3xl">Best sellers</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              These are the gifts customers have actually paid for, ranked by units sold. Prices and shipping are the
              current catalog amounts.
            </p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-nav hover:underline">
            Shop all gifts
          </Link>
        </div>
        <div className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {bestSellers.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
