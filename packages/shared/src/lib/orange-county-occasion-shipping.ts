import { ORANGE_COUNTY_OCCASION_CATEGORY_SLUGS, ORANGE_COUNTY_PRODUCT_TAG } from "../constants";

/** Flower rows in the Orange County workbook all use this shipping amount. */
export const ORANGE_COUNTY_FLOWER_SHIPPING_USD = 5;

/** Cake methods from the workbook. Saturday 2nd Day is not offered. */
export const ORANGE_COUNTY_CAKE_NEXT_DAY_USD = 22.99;
export const ORANGE_COUNTY_CAKE_SECOND_DAY_USD = 15.99;
export const ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD = 27.99;

/** Hamper shipping from each workbook row. 0 means the sheet says free shipping. */
export const ORANGE_COUNTY_HAMPER_SHIPPING_USD: Record<string, number> = {
  TFCC2608: 15.84,
  TFCC2609: 15.85,
  TFWGC2616: 0,
  TFWGC2617: 0,
  TFWGC2619: 0,
};

export function isOrangeCountyOccasionProduct(product: {
  tags?: string[] | null;
  categorySlug?: string | null;
}): boolean {
  if (product.tags?.includes(ORANGE_COUNTY_PRODUCT_TAG)) return true;
  return (ORANGE_COUNTY_OCCASION_CATEGORY_SLUGS as readonly string[]).includes(
    product.categorySlug ?? ""
  );
}

export function orangeCountyOccasionSku(item: {
  sku?: string | null;
  productSlug?: string | null;
}): string {
  const direct = (item.sku ?? "").trim().toUpperCase();
  if (/^(TFFF\d+|TFCC\d+|TFWGC\d+|TFBW\d+-\d+)$/.test(direct)) return direct;
  const slug = (item.productSlug ?? "").toLowerCase();
  const match = slug.match(/(tfff\d+|tfcc\d+|tfwgc\d+|tfbw\d+-\d+)$/i);
  return match ? match[1].toUpperCase() : "";
}

export function isOrangeCountyFlowerSku(sku: string): boolean {
  return sku.startsWith("TFFF");
}

export function isOrangeCountyHamperSku(sku: string): boolean {
  return sku.startsWith("TFCC") || sku.startsWith("TFWGC");
}

export function isOrangeCountyCakeSku(sku: string): boolean {
  return sku.startsWith("TFBW");
}

/** Workbook cakes and catalog cakes in the cakes category use the cake delivery methods. */
export function lineIsStorefrontCake(item: {
  sku?: string | null;
  productSlug?: string | null;
  categorySlug?: string | null;
}): boolean {
  if (item.categorySlug === "orange-county-cakes") return true;
  return isOrangeCountyCakeSku(orangeCountyOccasionSku(item));
}

/** Flower and hamper shipping. Cake delivery is chosen at checkout. */
export function orangeCountyOccasionFlatShippingUsd(
  items: Array<{ sku?: string | null; productSlug?: string | null; quantity: number }>
): number {
  let total = 0;
  for (const item of items) {
    const sku = orangeCountyOccasionSku(item);
    const qty = item.quantity || 0;
    if (qty <= 0) continue;
    if (isOrangeCountyFlowerSku(sku)) total += ORANGE_COUNTY_FLOWER_SHIPPING_USD * qty;
    else if (isOrangeCountyHamperSku(sku)) {
      total += (ORANGE_COUNTY_HAMPER_SHIPPING_USD[sku] ?? 0) * qty;
    }
  }
  return Math.round(total * 100) / 100;
}

export function orangeCountyCakeQuantity(
  items: Array<{ sku?: string | null; productSlug?: string | null; quantity: number }>
): number {
  return items.reduce((sum, item) => {
    return sum + (lineIsStorefrontCake(item) ? item.quantity || 0 : 0);
  }, 0);
}

export function orangeCountyCakeMethodUsd(optionId: string): number {
  if (optionId === "cake_next_day") return ORANGE_COUNTY_CAKE_NEXT_DAY_USD;
  if (optionId === "cake_second_day") return ORANGE_COUNTY_CAKE_SECOND_DAY_USD;
  if (optionId === "cake_saturday_next_day") return ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD;
  return 0;
}

function formatSheetUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

/** Customer-facing shipping line from the Orange County workbook. */
export function orangeCountyOccasionShippingLabel(product: {
  sku?: string | null;
  slug?: string | null;
  productSlug?: string | null;
  categorySlug?: string | null;
  tags?: string[] | null;
}): string | null {
  const sku = orangeCountyOccasionSku({
    sku: product.sku,
    productSlug: product.productSlug ?? product.slug,
  });
  if (!sku) return null;
  if (isOrangeCountyFlowerSku(sku)) return `Shipping ${formatSheetUsd(ORANGE_COUNTY_FLOWER_SHIPPING_USD)}`;
  if (isOrangeCountyHamperSku(sku)) {
    const amount = ORANGE_COUNTY_HAMPER_SHIPPING_USD[sku];
    if (amount == null) return null;
    if (amount === 0) return "Shipping Free";
    return `Shipping ${formatSheetUsd(amount)}`;
  }
  if (isOrangeCountyCakeSku(sku)) {
    return `Shipping: next business day ${formatSheetUsd(ORANGE_COUNTY_CAKE_NEXT_DAY_USD)}, second business day ${formatSheetUsd(ORANGE_COUNTY_CAKE_SECOND_DAY_USD)}, Saturday ${formatSheetUsd(ORANGE_COUNTY_CAKE_SATURDAY_NEXT_DAY_USD)}`;
  }
  return null;
}
