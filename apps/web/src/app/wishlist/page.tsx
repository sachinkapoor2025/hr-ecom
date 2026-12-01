import type { Metadata } from "next";
import { WishlistPageClient } from "./WishlistPageClient";
import { loadVisibleStorefrontProducts } from "@/lib/product-loader";

export const metadata: Metadata = {
  title: "Wish List",
  description: "Save Rakhis on UsaRakhi and come back to them before checkout.",
  robots: { index: false, follow: true },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function WishlistPage() {
  const visibleProducts = await loadVisibleStorefrontProducts();
  const recommendedProducts = visibleProducts.slice(0, 8);
  return (
    <WishlistPageClient visibleProducts={visibleProducts} recommendedProducts={recommendedProducts} />
  );
}
