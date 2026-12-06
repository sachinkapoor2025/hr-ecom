import {
  checkoutShippingOptionsForCart,
  datedDeliveryShippingUsd,
  defaultCheckoutShippingOption,
  deliveryDateShippingLabel,
  deliveryDateShippingTier,
  isAcceptedPreferredDeliveryDate,
  orangeCountyCakeQuantity,
  quoteAddressShipmentShipping,
  resolveCheckoutShippingCharge,
  shippingOptionServiceName,
  type CheckoutShippingOptionId,
} from "@hr-ecom/shared";

export type DeliveryQuoteItem = {
  price: number;
  quantity: number;
  productSlug: string;
  sku?: string | null;
  categorySlug?: string | null;
  tags?: string[] | null;
  image?: string | null;
  vendorSlug?: string | null;
};

/** Shipping for the selected delivery method, using the same quote checkout uses. */
export function quoteDeliveryMethodCharge(
  items: DeliveryQuoteItem[],
  method: CheckoutShippingOptionId,
  usdInrRate: number
): number {
  const quote = quoteAddressShipmentShipping({
    items: items.map((item) => ({
      price: item.price,
      quantity: item.quantity,
      productSlug: item.productSlug,
      sku: item.sku ?? undefined,
      tags: item.tags ?? undefined,
      image: item.image ?? undefined,
      vendorSlug: item.vendorSlug ?? undefined,
    })),
    currency: "USD",
    usdInrRate,
  });
  return resolveCheckoutShippingCharge({
    optionId: method,
    standardCharge: quote.totalCharge,
    currency: "USD",
    usdInrRate,
    cakeQuantity: orangeCountyCakeQuantity(items),
  });
}

export function deliveryMethodForItems(items: DeliveryQuoteItem[]): CheckoutShippingOptionId {
  const allowed = checkoutShippingOptionsForCart(items);
  const fallback = defaultCheckoutShippingOption(items);
  return allowed.some((option) => option.id === fallback) ? fallback : (allowed[0]?.id ?? "standard");
}

export type DatedShippingItem = DeliveryQuoteItem & {
  preferredDeliveryDate?: string | null;
};

/**
 * Date-window charge for lines that have a delivery date, plus the existing
 * quote for lines that do not. A cart with no selected date keeps the current quote.
 */
export function quoteCartShippingUsd(
  items: DatedShippingItem[],
  fallbackOption: CheckoutShippingOptionId,
  usdInrRate: number,
  now = new Date()
): { usd: number; label: string } {
  const dated = items.filter(
    (item) => item.preferredDeliveryDate && isAcceptedPreferredDeliveryDate(item.preferredDeliveryDate, now)
  );
  const undated = items.filter((item) => !dated.includes(item));
  let usd = datedDeliveryShippingUsd(dated, now) ?? 0;
  const labels = new Set<string>();
  for (const item of dated) {
    labels.add(deliveryDateShippingLabel(deliveryDateShippingTier(item.preferredDeliveryDate!, now)));
  }
  if (undated.length > 0) {
    const method = dated.length > 0 ? deliveryMethodForItems(undated) : fallbackOption;
    usd += quoteDeliveryMethodCharge(undated, method, usdInrRate);
    labels.add(shippingOptionServiceName(method));
  }
  return { usd, label: [...labels].join(" · ") || shippingOptionServiceName(fallbackOption) };
}
