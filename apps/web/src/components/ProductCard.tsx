"use client";

import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { WishlistButton } from "@/components/WishlistButton";
import { ProductImageRotator } from "@/components/ProductImageRotator";
import { SoldOutStamp } from "@/components/SoldOutStamp";
import { useCurrency } from "@/lib/currency-context";
import { getDiscountPercent } from "@/lib/pricing";

export function ProductCard({ product }: { product: Product }) {
  const { format } = useCurrency();
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const soldOut = (product.inventory ?? 0) <= 0;

  return (
    <div className="group border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow bg-white relative">
      {discount && !soldOut && (
        <span className="absolute top-3 left-3 z-10 bg-accent text-white text-xs font-bold px-2 py-1 rounded">
          {discount}% OFF
        </span>
      )}
      <div className="relative aspect-square bg-slate-50 flex items-center justify-center text-slate-400">
        <WishlistButton product={product} />
        <Link href={`/products/${product.slug}`} className="absolute inset-0 block">
          <ProductImageRotator
            images={product.images ?? []}
            alt={product.name}
            staggerKey={product.slug}
            className="absolute inset-0 h-full w-full"
          />
          {soldOut ? <SoldOutStamp /> : null}
        </Link>
      </div>
      <Link href={`/products/${product.slug}`} className="block p-3 sm:p-4">
        <h3 className="font-semibold text-sm text-slate-900 group-hover:text-primary line-clamp-2 min-h-[2.5rem] sm:text-base">
          {product.name}
        </h3>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <p className="text-sm font-bold text-accent sm:text-base">{format(product.price, product.currency)}</p>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <p className="text-sm text-slate-400 line-through">
              {format(product.compareAtPrice, product.currency)}
            </p>
          )}
          {discount !== null && !soldOut && (
            <span className="text-xs font-semibold text-green-600 ml-auto shrink-0">{discount}% OFF</span>
          )}
          {soldOut && (
            <span className="text-xs font-semibold text-green-600 ml-auto shrink-0">Sold out</span>
          )}
        </div>
      </Link>
    </div>
  );
}
