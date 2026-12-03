"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { isFastSelling } from "@hr-ecom/shared";
import { AddToCartControl } from "@/components/AddToCartControl";
import { WishlistButton } from "@/components/WishlistButton";
import { FastSellingBadge } from "@/components/FastSellingBadge";
import { OccasionShippingNote } from "@/components/OccasionShippingNote";
import { ProductImageRotator } from "@/components/ProductImageRotator";
import { SoldOutStamp } from "@/components/SoldOutStamp";
import { useCurrency } from "@/lib/currency-context";
import { productHasListingImage } from "@/lib/product-listing";
import { getDiscountPercent } from "@/lib/pricing";

export function HomeProductCard({
  product,
  showFastSellingBadge = false,
  hideFreeShipping = false,
}: {
  product: Product;
  showFastSellingBadge?: boolean;
  hideFreeShipping?: boolean;
}) {
  const { format } = useCurrency();
  const [visible, setVisible] = useState(() => productHasListingImage(product));
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const soldOut = (product.inventory ?? 0) <= 0;
  const fastSelling = !soldOut && (showFastSellingBadge || isFastSelling(product));

  if (!visible) return null;

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-slate-50">
        <div className="absolute top-2 left-2 z-10 flex flex-col items-start gap-1 max-w-[70%] pointer-events-none">
          {discount !== null && !soldOut && (
            <span className="bg-accent text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded shadow-sm">
              {discount}% OFF
            </span>
          )}
          {fastSelling && <FastSellingBadge className="!text-[10px] sm:!text-xs" />}
        </div>
        <WishlistButton product={product} className="!top-2 !right-2 z-20" />
        <Link href={`/products/${product.slug}`} className="absolute inset-0 block">
          <ProductImageRotator
            images={product.images ?? []}
            alt={product.name}
            staggerKey={product.slug}
            className="absolute inset-0 h-full w-full"
            onUnavailable={() => setVisible(false)}
          />
          {soldOut ? <SoldOutStamp /> : null}
        </Link>
      </div>
      <Link href={`/products/${product.slug}`} className="block flex-1">
        <div className="p-3 flex h-full flex-col">
          <h3 className="font-semibold text-sm text-slate-900 line-clamp-2 min-h-[2.75rem] hover:text-nav">
            {product.name}
          </h3>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-sm font-bold text-nav sm:text-base">{format(product.price, product.currency)}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-slate-400 line-through">
                {format(product.compareAtPrice, product.currency)}
              </span>
            )}
            {discount !== null && !soldOut && (
              <span className="text-xs font-semibold text-green-600 ml-auto shrink-0">{discount}% OFF</span>
            )}
            {soldOut && (
              <span className="text-xs font-semibold text-green-600 ml-auto shrink-0">Sold out</span>
            )}
          </div>
          <OccasionShippingNote product={product} hideFree={hideFreeShipping} />
          <p className="mt-1 text-xs text-slate-500">Ships inside the USA</p>
        </div>
      </Link>
      <div className="mt-auto px-3 pb-3">
        <AddToCartControl productSlug={product.slug} disabled={soldOut} />
      </div>
    </div>
  );
}
