import {
  checkoutShippingOptionsForCart,
  defaultCheckoutShippingOption,
  orangeCountyCakeQuantity,
  quoteAddressShipmentShipping,
  resolveCheckoutShippingCharge,
  type CheckoutShippingOptionId,
  type DeliveryDateMethodId,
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
  method: DeliveryDateMethodId | CheckoutShippingOptionId,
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
