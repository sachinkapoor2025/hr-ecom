import { orangeCountyOccasionShippingLabel } from "@hr-ecom/shared";

export function OccasionShippingNote({
  product,
  className = "mt-1 text-xs leading-snug text-slate-600",
}: {
  product: {
    sku?: string | null;
    slug?: string | null;
    categorySlug?: string | null;
    tags?: string[] | null;
  };
  className?: string;
}) {
  const label = orangeCountyOccasionShippingLabel(product);
  if (!label) return null;
  return <p className={className}>{label}</p>;
}
