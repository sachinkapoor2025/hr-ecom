import { orangeCountyOccasionShippingLabel } from "@hr-ecom/shared";

export function OccasionShippingNote({
  product,
  className = "mt-1 text-xs leading-snug text-slate-600",
  hideFree = false,
}: {
  product: {
    sku?: string | null;
    slug?: string | null;
    categorySlug?: string | null;
    tags?: string[] | null;
  };
  className?: string;
  /** New catalog pages should not say shipping is free. */
  hideFree?: boolean;
}) {
  const label = orangeCountyOccasionShippingLabel(product);
  if (!label || (hideFree && label === "Shipping Free")) return null;
  return <p className={className}>{label}</p>;
}
