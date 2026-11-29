/** A listing card needs a real image URL. Empty galleries are left off the page. */
export function productHasListingImage(product: { images?: string[] | null }): boolean {
  return (product.images ?? []).some((image) => typeof image === "string" && image.trim().length > 0);
}
