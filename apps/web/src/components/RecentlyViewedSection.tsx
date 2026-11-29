"use client";

import { useEffect, useState } from "react";
import type { Product } from "@hr-ecom/shared";
import { HomeProductCard } from "@/components/HomeProductCard";
import { readRecentlyViewedSlugs } from "@/lib/recently-viewed";

export function RecentlyViewedSection({ fallback }: { fallback: Product[] }) {
  const [mode, setMode] = useState<"pending" | "history" | "fallback">("pending");
  const [products, setProducts] = useState<Product[]>(fallback);

  useEffect(() => {
    const slugs = readRecentlyViewedSlugs();
    if (slugs.length === 0) {
      setProducts(fallback);
      setMode("fallback");
      return;
    }

    let cancelled = false;
    void Promise.all(
      slugs.map(async (slug) => {
        try {
          const response = await fetch(`/api/storefront-product/${encodeURIComponent(slug)}`);
          if (!response.ok) return null;
          const data = (await response.json()) as { product?: Product };
          return data.product?.published === false ? null : data.product ?? null;
        } catch {
          return null;
        }
      })
    ).then((loaded) => {
      if (cancelled) return;
      const seen = new Set<string>();
      const history = loaded.filter((product): product is Product => {
        if (!product?.slug || seen.has(product.slug)) return false;
        seen.add(product.slug);
        return true;
      });
      if (history.length === 0) {
        setProducts(fallback);
        setMode("fallback");
        return;
      }
      setProducts(history);
      setMode("history");
    });

    return () => {
      cancelled = true;
    };
  }, [fallback]);

  if (products.length === 0 && mode !== "pending") return null;

  return (
    <section className="bg-white" aria-labelledby="recently-viewed-heading">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <h2 id="recently-viewed-heading" className="font-serif text-3xl text-[#183a68] sm:text-4xl">
          Recently Viewed Products
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          {mode === "history"
            ? "Products you opened on this browser, newest first."
            : "You have not opened a product yet. These are suggestions, one from each category — not your browsing history."}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
