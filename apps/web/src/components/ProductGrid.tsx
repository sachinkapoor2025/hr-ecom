"use client";

import { Suspense } from "react";
import { HomeProductCard } from "@/components/HomeProductCard";
import { ProductSortBar, sortProducts, type ProductSort } from "@/components/ProductSortBar";
import type { Product } from "@hr-ecom/shared";

/**
 * Product cards render in the initial HTML (no "Loading products…" Suspense).
 * Only the sort control uses useSearchParams and stays behind a tiny Suspense boundary.
 */
export function ProductGrid({
  products,
  showSort = true,
  sort = "featured",
}: {
  products: Product[];
  showSort?: boolean;
  /** Server-resolved sort so the grid HTML matches ?sort= without waiting on hydration. */
  sort?: ProductSort;
}) {
  const sorted = sortProducts(products, sort);

  return (
    <>
      {showSort && products.length > 1 && (
        <div className="flex justify-end mb-4">
          <Suspense fallback={<div className="h-9 w-40" aria-hidden />}>
            <ProductSortBar />
          </Suspense>
        </div>
      )}
      <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 lg:grid-cols-5">
        {sorted.map((p) => (
          <HomeProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
