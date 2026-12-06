import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { pickBestSellers } from "@hr-ecom/shared";
import { HomeProductCard } from "@/components/HomeProductCard";

export function BestSellersSection({
  products,
  curated = false,
}: {
  products: Product[];
  /** Homepage row of flowers, cakes, and hampers, already chosen. */
  curated?: boolean;
}) {
  const bestSellers = curated ? products.slice(0, 4) : pickBestSellers(products, 4);
  if (bestSellers.length === 0) return null;

  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-nav">
              {curated ? "Flowers, cakes, and hampers" : "From paid orders"}
            </p>
            <h2 className="text-2xl font-bold text-primary md:text-3xl">Best sellers</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              {curated
                ? "A flower, a cake, and a hamper from the current catalog. The price on each card is the website price."
                : "These are the gifts customers have actually paid for, ranked by units sold. Prices and shipping are the current catalog amounts."}
            </p>
          </div>
          {!curated ? (
            <Link href="/products" className="text-sm font-semibold text-nav hover:underline">
              View all
            </Link>
          ) : null}
        </div>
        <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 lg:grid-cols-5">
          {bestSellers.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
