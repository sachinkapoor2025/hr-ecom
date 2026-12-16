"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { isFastSelling } from "@hr-ecom/shared";
import { AddToCartControl } from "@/components/AddToCartControl";
import { WishlistButton } from "@/components/WishlistButton";
import { FastSellingBadge } from "@/components/FastSellingBadge";
import { ProductImageRotator } from "@/components/ProductImageRotator";
import { SoldOutStamp } from "@/components/SoldOutStamp";
import { useCurrency } from "@/lib/currency-context";
import { productHasListingImage } from "@/lib/product-listing";
import { getDiscountPercent } from "@/lib/pricing";

export function HomeProductCard({
  product,
  showFastSellingBadge = false,
}: {
  product: Product;
  showFastSellingBadge?: boolean;
}) {
  const { format } = useCurrency();
  const [visible, setVisible] = useState(() => productHasListingImage(product));
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const soldOut = (product.inventory ?? 0) <= 0;
  const fastSelling = !soldOut && (showFastSellingBadge || isFastSelling(product));

  const comboImages =
    product.categorySlug === "gift-combos" ? (product.images ?? []).filter(Boolean).slice(0, 2) : [];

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
          {comboImages.length === 1 ? (
            <ComboPhoto src={comboImages[0]} alt={product.name} onUnavailable={() => setVisible(false)} />
          ) : comboImages.length >= 2 ? (
            <ComboPair images={comboImages} alt={product.name} onUnavailable={() => setVisible(false)} />
          ) : (
            <ProductImageRotator
              images={product.images ?? []}
              alt={product.name}
              staggerKey={product.slug}
              className="absolute inset-0 h-full w-full"
              onUnavailable={() => setVisible(false)}
            />
          )}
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
        </div>
      </Link>
      <div className="mt-auto px-3 pb-3">
        <AddToCartControl productSlug={product.slug} disabled={soldOut} />
      </div>
    </div>
  );
}

function ComboPhoto({
  src,
  alt,
  onUnavailable,
}: {
  src: string;
  alt: string;
  onUnavailable: () => void;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (failed) onUnavailable();
  }, [failed, onUnavailable]);
  if (failed) return <span className="absolute inset-0 bg-slate-100" />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="absolute inset-0 h-full w-full object-cover object-center bg-white"
      onError={() => setFailed(true)}
    />
  );
}

function ComboPair({
  images,
  alt,
  onUnavailable,
}: {
  images: string[];
  alt: string;
  onUnavailable: () => void;
}) {
  const [failed, setFailed] = useState<boolean[]>(() => images.map(() => false));
  useEffect(() => {
    if (failed.length > 0 && failed.every(Boolean)) onUnavailable();
  }, [failed, onUnavailable]);
  return (
    <span className="absolute inset-0 grid grid-cols-2 bg-white">
      {images.map((src, index) =>
        failed[index] ? (
          <span key={src} className="h-full w-full bg-slate-100" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={index === 0 ? alt : ""}
            className="h-full w-full object-cover object-center"
            onError={() =>
              setFailed((current) => current.map((value, item) => (item === index ? true : value)))
            }
          />
        )
      )}
    </span>
  );
}
