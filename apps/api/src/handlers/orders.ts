import { PutCommand, GetCommand, QueryCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { v4 as uuidv4 } from "uuid";
import {
  checkoutSchema,
  EMAIL_ADDRESS_MESSAGE,
  isValidEmailAddress,
  leadCaptureSchema,
  LEAD_STATUS,
  updateLeadSchema,
  orderStatusUpdateSchema,
  correctOrderAddressSchema,
  MAX_ORDER_ADDRESS_CORRECTIONS,
  orderKeys,
  cartKeys,
  customerKeys,
  ORDER_STATUS,
  ORDER_STATUS_TRANSITIONS,
  convertCartItemsToCurrency,
  cartSubtotal,
  couponEligibleSubtotal,
  buildOrderShipments,
  singleCheckoutShipment,
  isAcceptedPreferredDeliveryDate,
  preferredDeliveryDateError,
  datedDeliveryShippingUsd,
  deliveryDateShippingLabel,
  deliveryDateShippingTier,
  defaultCheckoutShippingOption,
  quoteAddressShipmentShipping,
  orangeCountyCakeQuantity,
  preferredDeliveryDateToIso,
  buildInitialVendorFulfillments,
  ensureVendorFulfillments,
  upsertVendorFulfillment,
  primaryTrackingFromFulfillments,
  allVendorsHaveTracking,
  anyVendorHasTracking,
  isMultiVendorOrder,
  STRIPE_PAYMENTS_ENABLED,
  orangeCountyOccasionFlatShippingUsd,
  convertCurrencyAmount,
  resolveCheckoutShippingCharge,
  shippingOptionServiceCode,
  shippingOptionServiceName,
  type CheckoutShippingOptionId,
  type Order,
  type OrderStatusHistoryEntry,
  type ShippingAddress,
  type CartItem,
  type VendorFulfillment,
} from "@hr-ecom/shared";
import { resolveCheckoutUsdInrRate } from "../lib/exchange-rate";
import { docClient, ORDERS_TABLE, CUSTOMERS_TABLE, CARTS_TABLE, now } from "../lib/db";
import { ok, created, badRequest, unauthorized, forbidden, notFound } from "../lib/response";
import { getAuth, getSessionId, getUserOrSessionKey, requireAdmin } from "../lib/auth";
import { getCartHandler, clearCartForUser } from "./cart";
import {
  notifyAdminLead,
  notifyAdminOrderPaid,
  notifyAdminOrderPlaced,
  notifyAdminOrderPaymentFailed,
  notifyCustomerOrderStatusChange,
  notifyCustomerAddressCorrected,
} from "../lib/email";
import { decrementInventoryForOrder, validateOrderInventory } from "../lib/inventory";
import { applyDeliveryReviewSchedule, notifyReviewRequestAfterStatusChange } from "./review-emails";
import { markCartConverted } from "./abandoned-cart-emails";
import { upsertSessionProfile } from "../lib/customer-profile";
import {
  allocateOrderNumberForCart,
  putOrderNumberPointer,
  resolveOrderByIdOrNumber,
} from "../lib/order-numbers";
import {
  applyPercentDiscount,
  issueWelcomeCoupon,
  markCouponUsed,
  validateCouponRecord,
} from "./coupons";
import { resolveShippingForCheckout, purchaseLabelForOrder } from "../lib/shipping/checkout-shipping";
import { loadShippingSettings } from "../lib/shipping";

type StoredOrder = Order & {
  PK: string;
  SK: string;
  GSI1PK: string;
  GSI1SK: string;
  GSI2PK: string;
  GSI2SK: string;
  GSI3PK: string;
  GSI3SK: string;
};

function buildOrderItem(order: Order, userKey: string): StoredOrder {
  return {
    ...order,
    PK: orderKeys.pk(order.orderId),
    SK: orderKeys.sk(),
    GSI1PK: orderKeys.gsi1pk(userKey),
    GSI1SK: orderKeys.gsi1sk(order.createdAt),
    GSI2PK: orderKeys.gsi2pk(),
    GSI2SK: orderKeys.gsi2sk(order.createdAt),
    GSI3PK: orderKeys.gsi3pk(order.status),
    GSI3SK: orderKeys.gsi3sk(order.createdAt),
  };
}

function normalizeEmail(email?: string): string | undefined {
  const trimmed = email?.trim();
  if (!trimmed || !isValidEmailAddress(trimmed)) return undefined;
  return trimmed;
}

export async function captureLead(event: APIGatewayProxyEventV2) {
  if ((event.body?.length ?? 0) > 16 * 1024) return badRequest("Payload too large");
  const body = JSON.parse(event.body ?? "{}");
  const parsed = leadCaptureSchema.safeParse(body);
  if (!parsed.success) return badRequest(parsed.error.message);

  const timestamp = now();
  const sessionId = parsed.data.sessionId;
  const email = normalizeEmail(parsed.data.email);
  if (parsed.data.source === "contact" && !email) {
    return badRequest(EMAIL_ADDRESS_MESSAGE);
  }

  let welcomeCoupon:
    | {
        code: string;
        expiresAt: string;
        discountPercent: number;
        reused?: boolean;
        alreadyClaimedToday?: boolean;
      }
    | undefined;
  let leadPayload = parsed.data;
  if (parsed.data.source === "newsletter") {
    const phone = parsed.data.phone?.trim();
    const isStayUpdated = parsed.data.metadata?.stayUpdated === "1";
    // Spin-wheel / early-bird coupons need a phone. Stay Updated is email-only opt-in.
    const isSpinOffer =
      !isStayUpdated &&
      (Boolean(phone) ||
        Boolean(parsed.data.metadata?.discountPercent) ||
        parsed.data.metadata?.trigger === "daily_deal_wheel" ||
        parsed.data.metadata?.offer === "discount_of_the_day");

    if (isSpinOffer) {
      if (!phone) return badRequest("Enter a valid mobile number to spin");
      const requested = Number(parsed.data.metadata?.discountPercent);
      try {
        welcomeCoupon = await issueWelcomeCoupon({
          phone,
          email,
          name: parsed.data.name,
          sessionId,
          discountPercent: Number.isFinite(requested) ? requested : undefined,
        });
      } catch (err) {
        return badRequest(err instanceof Error ? err.message : "Could not issue discount coupon");
      }
      leadPayload = {
        ...parsed.data,
        metadata: {
          ...parsed.data.metadata,
          couponCode: welcomeCoupon.code,
          couponExpiresAt: welcomeCoupon.expiresAt,
          discountPercent: String(welcomeCoupon.discountPercent),
          alreadyClaimedToday: welcomeCoupon.alreadyClaimedToday ? "true" : "false",
          offer: "discount_of_the_day",
        },
      };
    } else if (!email) {
      return badRequest(EMAIL_ADDRESS_MESSAGE);
    }
  }

  // lead event (co-located under the session)
  const { email: _submittedEmail, ...leadWithoutEmail } = leadPayload;
  await docClient.send(
    new PutCommand({
      TableName: CUSTOMERS_TABLE,
      Item: {
        ...leadWithoutEmail,
        ...(email ? { email } : {}),
        leadId: uuidv4(),
        PK: customerKeys.pk(sessionId),
        SK: customerKeys.leadSk(timestamp),
        GSI1PK: customerKeys.gsi1pk(),
        GSI1SK: customerKeys.gsi1sk(timestamp),
        createdAt: timestamp,
        updatedAt: timestamp,
        leadStatus: LEAD_STATUS.NEW,
      },
    })
  );

  await upsertSessionProfile(sessionId, {
    name: leadPayload.name,
    email: leadPayload.email,
    phone: leadPayload.phone,
  });

  const emailResult = await notifyAdminLead(leadPayload);
  const isStayUpdated = leadPayload.metadata?.stayUpdated === "1";
  const isSpinOfferSaved = leadPayload.metadata?.offer === "discount_of_the_day";
  // Contact must deliver email. A spin coupon is already saved — mail failure must
  // not hide that customer from Welcome Leads or discard their code.
  // Stay Updated already persisted the lead. Reviews publish without an approval email.
  const emailRequired =
    leadPayload.source === "contact" ||
    (leadPayload.source === "newsletter" &&
      Boolean(email) &&
      !isStayUpdated &&
      !isSpinOfferSaved);

  if (emailRequired && emailResult.skipped) {
    console.error("Email skipped — SMTP not configured:", leadPayload.source);
    return badRequest(
      "Email is not configured on the server yet. Please contact us on WhatsApp or at order@usarakhi.com."
    );
  }

  if (emailRequired && !emailResult.ok) {
    console.error("Lead email failed:", leadPayload.source, emailResult.error);
    return badRequest(
      emailResult.error ??
        "Your message was saved but email could not be sent. Please WhatsApp us or email order@usarakhi.com directly."
    );
  }

  if (isSpinOfferSaved && !emailResult.ok && !emailResult.skipped) {
    console.error("Spin notification failed after the lead was saved:", emailResult.error);
  }

  return created({
    ok: true,
    emailSent: emailResult.ok,
    ...(welcomeCoupon ? { coupon: welcomeCoupon } : {}),
  });
}

async function rememberPendingCheckout(userKey: string, orderId: string): Promise<void> {
  await docClient.send(
    new UpdateCommand({
      TableName: CARTS_TABLE,
      Key: { PK: cartKeys.pk(userKey), SK: cartKeys.sk() },
      UpdateExpression: "SET pendingOrderId = :id",
      ExpressionAttributeValues: { ":id": orderId },
    })
  );
}

/** A second Pay click reuses the unpaid order instead of charging a second one. */
async function reusePendingCheckout(
  event: APIGatewayProxyEventV2,
  userKey: string
): Promise<Awaited<ReturnType<typeof retryOrderPayment>> | null> {
  const result = await docClient.send(
    new GetCommand({
      TableName: CARTS_TABLE,
      Key: { PK: cartKeys.pk(userKey), SK: cartKeys.sk() },
    })
  );
  const pendingOrderId = result.Item?.pendingOrderId;
  if (typeof pendingOrderId !== "string" || !pendingOrderId) return null;

  const existing = await fetchOrder(pendingOrderId);
  if (!existing || existing.status !== ORDER_STATUS.PENDING_PAYMENT) return null;

  const auth = getAuth(event);
  const sessionId = getSessionId(event);
  const owns = Boolean(
    (auth?.userId && existing.userId === auth.userId) ||
      (sessionId && existing.sessionId === sessionId)
  );
  if (!owns) return null;

  return retryOrderPayment({
    ...event,
    pathParameters: { ...(event.pathParameters ?? {}), orderId: pendingOrderId },
  });
}

export async function checkout(event: APIGatewayProxyEventV2) {
  const userKey = getUserOrSessionKey(event);
  if (!userKey) return unauthorized("Session or auth required");

  const body = JSON.parse(event.body ?? "{}");
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) return badRequest(parsed.error.message);

  const cartResponse = await getCartHandler(event);
  const cartBody = JSON.parse(
    typeof cartResponse === "string" ? cartResponse : (cartResponse.body ?? "{}")
  );
  const cart = cartBody.cart;

  if (!cart?.items?.length) return badRequest("Cart is empty");

  const reused = await reusePendingCheckout(event, userKey);
  if (reused) return reused;

  const cartCurrency = cart.items[0]?.currency ?? "USD";
  const checkoutCurrency = parsed.data.checkoutCurrency ?? cartCurrency;

  if (parsed.data.paymentMethod === "stripe" && !STRIPE_PAYMENTS_ENABLED) {
    return badRequest(
      "Stripe card payments are temporarily unavailable. Please pay with Razorpay."
    );
  }

  if (parsed.data.paymentMethod === "stripe" && checkoutCurrency !== "USD") {
    return badRequest("Stripe checkout requires USD. Switch currency to USD or pay with Razorpay.");
  }

  const usdInrRate = await resolveCheckoutUsdInrRate(parsed.data.usdInrRate);
  const orderItems: CartItem[] =
    checkoutCurrency !== cartCurrency
      ? convertCartItemsToCurrency(cart.items, checkoutCurrency, usdInrRate)
      : (cart.items as CartItem[]);

  const stockError = await validateOrderInventory(orderItems);
  if (stockError) return badRequest(stockError);

  let preferredDeliveryDate = parsed.data.preferredDeliveryDate?.trim() || undefined;
  if (preferredDeliveryDate && preferredDeliveryDateError(preferredDeliveryDate)) {
    preferredDeliveryDate = undefined;
  }
  for (const item of orderItems) {
    const itemDate = item.preferredDeliveryDate?.trim();
    if (itemDate && !preferredDeliveryDateError(itemDate)) {
      if (!item.deliveryMethod) item.deliveryMethod = deliveryDateShippingTier(itemDate);
      continue;
    }
    if (itemDate) delete item.preferredDeliveryDate;
    if (preferredDeliveryDate) {
      item.preferredDeliveryDate = preferredDeliveryDate;
      if (!item.deliveryMethod) item.deliveryMethod = deliveryDateShippingTier(preferredDeliveryDate);
    }
  }
  const orderDeliveryDate =
    preferredDeliveryDate ||
    orderItems
      .map((item) => item.preferredDeliveryDate?.trim())
      .filter((date): date is string => Boolean(date))
      .sort()[0];

  const subtotal = cartSubtotal(orderItems);
  const checkoutShipments =
    parsed.data.shipments?.length
      ? parsed.data.shipments
      : [singleCheckoutShipment(parsed.data.shippingAddress, orderItems)];

  const shippingSettings = await loadShippingSettings();
  const primaryDestination = checkoutShipments[0].shippingAddress;
  const primaryLines = checkoutShipments[0].items;
  const cartBySlug = new Map<string, CartItem>(
    orderItems.map((i) => [i.productSlug, i])
  );
  const primarySubtotal = primaryLines.reduce((sum, line) => {
    const item = cartBySlug.get(line.productSlug);
    return sum + (item ? item.price * line.quantity : 0);
  }, 0);

  /** Rate-shop primary package for label metadata; customer charge uses per-shipment threshold. */
  const shippingResult = await resolveShippingForCheckout({
    destination: {
      line1: primaryDestination.line1,
      line2: primaryDestination.line2,
      city: primaryDestination.city,
      state: primaryDestination.state,
      postalCode: primaryDestination.postalCode,
      country: primaryDestination.country,
    },
    cartItems: primaryLines.map((i) => ({
      productSlug: i.productSlug,
      quantity: i.quantity,
    })),
    subtotal: primarySubtotal,
    currency: checkoutCurrency as "USD" | "INR",
    usdInrRate,
    shippingServiceCode: parsed.data.shippingServiceCode,
    shippingRateId: parsed.data.shippingRateId,
    settings: shippingSettings,
  });

  if (shippingResult.warning) {
    console.warn("Checkout shipping rate lookup:", shippingResult.warning);
  }

  const shippingOption = (parsed.data.shippingOption ?? "standard") as CheckoutShippingOptionId;
  if (shippingOption === "two_day") {
    return badRequest("2-day delivery is no longer available");
  }
  if (shippingOption === "three_day") {
    return badRequest("3-day delivery is no longer available");
  }
  const standardShippingCharge =
    shippingSettings.customerShippingMode === "pass_through"
      ? shippingResult.customerShippingCharge
      : undefined;
  // Build once with threshold logic so we know the standard charge when needed.
  const thresholdBuilt = buildOrderShipments({
    cartItems: orderItems,
    checkoutShipments,
    currency: checkoutCurrency as "USD" | "INR",
    usdInrRate,
    ...(standardShippingCharge != null ? { passThroughShipping: standardShippingCharge } : {}),
  });
  if ("error" in thresholdBuilt) return badRequest(thresholdBuilt.error);

  const passThroughBase =
    shippingSettings.customerShippingMode === "pass_through"
      ? thresholdBuilt.shippingTotal +
        (checkoutCurrency === "INR"
          ? convertCurrencyAmount(
              orangeCountyOccasionFlatShippingUsd(orderItems),
              "USD",
              "INR",
              usdInrRate
            )
          : orangeCountyOccasionFlatShippingUsd(orderItems))
      : thresholdBuilt.shippingTotal;
  const customerShippingCharge = resolveCheckoutShippingCharge({
    optionId: shippingOption,
    standardCharge: passThroughBase,
    currency: checkoutCurrency as "USD" | "INR",
    usdInrRate,
    cakeQuantity: orangeCountyCakeQuantity(orderItems),
  });

  const datedLines = orderItems.filter(
    (item) => item.preferredDeliveryDate && isAcceptedPreferredDeliveryDate(item.preferredDeliveryDate)
  );
  let chargedShipping = customerShippingCharge;
  let chargedServiceName = shippingOptionServiceName(shippingOption);
  if (datedLines.length > 0) {
    const datedUsd = datedDeliveryShippingUsd(datedLines) ?? 0;
    const undated = orderItems.filter((item) => !datedLines.includes(item));
    let undatedUsd = 0;
    if (undated.length > 0) {
      const quote = quoteAddressShipmentShipping({
        items: undated.map((item) => ({
          price: item.price,
          quantity: item.quantity,
          productSlug: item.productSlug,
          sku: item.sku,
          image: item.image,
          vendorSlug: item.vendorSlug,
        })),
        currency: "USD",
        usdInrRate,
      });
      undatedUsd = resolveCheckoutShippingCharge({
        optionId: defaultCheckoutShippingOption(undated),
        standardCharge: quote.totalCharge,
        currency: "USD",
        usdInrRate,
        cakeQuantity: orangeCountyCakeQuantity(undated),
      });
    }
    const usd = datedUsd + undatedUsd;
    chargedShipping =
      checkoutCurrency === "INR" ? convertCurrencyAmount(usd, "USD", "INR", usdInrRate) : usd;
    const labels = [
      ...new Set(
        datedLines.map((item) =>
          deliveryDateShippingLabel(deliveryDateShippingTier(item.preferredDeliveryDate!))
        )
      ),
    ];
    chargedServiceName = labels.join(" · ") || chargedServiceName;
  }

  const built = buildOrderShipments({
    cartItems: orderItems,
    checkoutShipments,
    currency: checkoutCurrency as "USD" | "INR",
    usdInrRate,
    passThroughShipping: chargedShipping,
  });
  if ("error" in built) return badRequest(built.error);

  const shipping = built.shippingTotal;
  const orderShipments = built.shipments;
  const tax = 0;

  let discount = 0;
  let couponCode: string | undefined;
  const checkoutEmail = normalizeEmail(parsed.data.shippingAddress.email);
  const checkoutPhone = parsed.data.shippingAddress.phone?.trim();

  if (parsed.data.couponCode?.trim()) {
    if (!checkoutEmail && !checkoutPhone) {
      return badRequest("Phone or email is required to apply a coupon");
    }
    const eligibleSubtotal = couponEligibleSubtotal(orderItems as CartItem[]);
    const coupon = await validateCouponRecord(parsed.data.couponCode, {
      email: checkoutEmail,
      phone: checkoutPhone,
    });
    if (!coupon.valid) return badRequest(coupon.error ?? "Invalid coupon code");
    discount = applyPercentDiscount(eligibleSubtotal, coupon.discountPercent!);
    couponCode = coupon.code;
  }

  const total = Math.max(0, subtotal - discount + shipping + tax);
  const currency = checkoutCurrency;

  const orderId = uuidv4();
  const timestamp = now();
  const auth = getAuth(event);
  const sessionId = getSessionId(event);

  if (sessionId) {
    await upsertSessionProfile(sessionId, {
      name: parsed.data.shippingAddress.name,
      email: parsed.data.shippingAddress.email,
      phone: parsed.data.shippingAddress.phone,
    });
  }

  const vendorSlugs = [
    ...new Set(
      (orderItems as CartItem[])
        .map((i) => i.vendorSlug)
        .filter((v): v is string => Boolean(v))
    ),
  ];
  const vendorFulfillments = buildInitialVendorFulfillments(orderItems as CartItem[]);

  const orderNumber = await allocateOrderNumberForCart(orderItems as CartItem[], vendorSlugs);

  const attribution = parsed.data.attribution
    ? {
        ...parsed.data.attribution,
        version: 1 as const,
        sessionId: parsed.data.attribution.sessionId || sessionId || undefined,
        visitorId: parsed.data.attribution.visitorId || sessionId || undefined,
      }
    : undefined;

  const order: Order = {
    orderId,
    orderNumber,
    userId: auth?.userId,
    sessionId,
    items: orderItems,
    subtotal,
    discount,
    ...(couponCode ? { couponCode } : {}),
    shipping,
    tax,
    total,
    currency,
    ...(vendorSlugs.length ? { vendorSlugs } : {}),
    vendorFulfillments,
    status: ORDER_STATUS.PENDING_PAYMENT,
    statusHistory: [{ status: ORDER_STATUS.PENDING_PAYMENT, at: timestamp }],
    shippingAddress: orderShipments[0]?.shippingAddress ?? parsed.data.shippingAddress,
    shipments: orderShipments,
    shippingOption,
    ...(orderDeliveryDate
      ? { estimatedDeliveryAt: preferredDeliveryDateToIso(orderDeliveryDate) }
      : {}),
    shippingServiceCode: shippingOptionServiceCode(shippingOption),
    shippingServiceName: chargedServiceName,
    ...(shippingResult.labelStatus && { labelStatus: shippingResult.labelStatus }),
    ...(shippingResult.warning &&
      !shippingResult.selected && {
        labelStatus: "queued" as const,
      }),
    ...(attribution ? { attribution } : {}),
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  const { prepareStripePayment, stripeSecretKeyMode } = await import("./payments/stripe");
  const { createRazorpayOrder } = await import("./payments/razorpay");

  if (parsed.data.paymentMethod === "stripe") {
    const payment = await prepareStripePayment(order);
    if (payment.alreadyPaid) {
      await markOrderPaid(order.orderId, { paymentIntentId: payment.paymentIntentId });
      return badRequest("This order is already paid");
    }
    order.paymentProvider = "stripe";
    order.paymentIntentId = payment.paymentIntentId;
    await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: buildOrderItem(order, userKey) }));
    await putOrderNumberPointer(orderNumber, orderId);
    await rememberPendingCheckout(userKey, orderId).catch((err) => {
      console.error("Could not remember pending checkout", err);
    });
    // Keep cart until payment succeeds so cancel/retry still has items.
    const emailResult = await notifyAdminOrderPlaced(order);
    if (!emailResult.ok) console.error("Order placed email failed:", emailResult.error);
    return created({
      order,
      clientSecret: payment.clientSecret,
      stripeMode: stripeSecretKeyMode(),
    });
  }

  const payment = await createRazorpayOrder(order);
  order.paymentProvider = "razorpay";
  order.razorpayOrderId = payment.razorpayOrderId;
  await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: buildOrderItem(order, userKey) }));
  await putOrderNumberPointer(orderNumber, orderId);
  await rememberPendingCheckout(userKey, orderId).catch((err) => {
    console.error("Could not remember pending checkout", err);
  });
  // Keep cart until payment succeeds so cancel/retry still has items.
  const emailResult = await notifyAdminOrderPlaced(order);
  if (!emailResult.ok) console.error("Order placed email failed:", emailResult.error);
  return created({
    order,
    razorpayOrderId: payment.razorpayOrderId,
    razorpayKeyId: payment.keyId,
    ...(payment.qrImageUrl ? { razorpayQrImageUrl: payment.qrImageUrl } : {}),
  });
}

export async function listOrders(event: APIGatewayProxyEventV2) {
  const auth = getAuth(event);
  if (!auth) return unauthorized();

  const result = await docClient.send(
    new QueryCommand({
      TableName: ORDERS_TABLE,
      IndexName: "GSI1",
      KeyConditionExpression: "GSI1PK = :pk",
      ExpressionAttributeValues: { ":pk": orderKeys.gsi1pk(auth.userId) },
      ScanIndexForward: false,
    })
  );

  return ok({ orders: result.Items ?? [] });
}

/** List fields only — omit trackingEvents, shipments, attribution, review logs (Lambda 6MB cap). */
const ADMIN_ORDER_LIST_ATTR_NAMES = {
  "#oid": "orderId",
  "#onum": "orderNumber",
  "#st": "status",
  "#tot": "total",
  "#cur": "currency",
  "#ca": "createdAt",
  "#ua": "updatedAt",
  "#tn": "trackingNumber",
  "#car": "carrier",
  "#pp": "paymentProvider",
  "#sa": "shippingAddress",
  "#eda": "estimatedDeliveryAt",
  "#da": "deliveredAt",
  "#ls": "labelStatus",
  "#ssn": "shippingServiceName",
  "#vs": "vendorSlugs",
  "#vf": "vendorFulfillments",
  "#items": "items",
};

const ADMIN_ORDER_LIST_PROJECTION = Object.keys(ADMIN_ORDER_LIST_ATTR_NAMES).join(", ");

type AdminOrderListItem = {
  orderId: string;
  orderNumber?: string;
  status: string;
  total: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
  carrier?: string;
  paymentProvider?: string;
  shippingAddress: { name: string; email: string; phone?: string };
  estimatedDeliveryAt?: string;
  deliveredAt?: string;
  labelStatus?: StoredOrder["labelStatus"];
  shippingServiceName?: string;
  vendorSlugs?: string[];
  vendorFulfillments?: VendorFulfillment[];
  items: Array<{ vendorSlug?: string; sku?: string; name?: string; image?: string }>;
};

function toAdminOrderListItem(order: StoredOrder): AdminOrderListItem {
  const addr = order.shippingAddress;
  return {
    orderId: order.orderId,
    ...(order.orderNumber ? { orderNumber: order.orderNumber } : {}),
    status: order.status,
    total: order.total,
    currency: order.currency,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    ...(order.trackingNumber ? { trackingNumber: order.trackingNumber } : {}),
    ...(order.carrier ? { carrier: order.carrier } : {}),
    ...(order.paymentProvider ? { paymentProvider: order.paymentProvider } : {}),
    shippingAddress: {
      name: addr?.name ?? "",
      email: addr?.email ?? "",
      ...(addr?.phone ? { phone: addr.phone } : {}),
    },
    ...(order.estimatedDeliveryAt ? { estimatedDeliveryAt: order.estimatedDeliveryAt } : {}),
    ...(order.deliveredAt ? { deliveredAt: order.deliveredAt } : {}),
    ...(order.labelStatus ? { labelStatus: order.labelStatus } : {}),
    ...(order.shippingServiceName ? { shippingServiceName: order.shippingServiceName } : {}),
    ...(order.vendorSlugs?.length ? { vendorSlugs: order.vendorSlugs } : {}),
    ...(order.vendorFulfillments?.length
      ? {
          vendorFulfillments: order.vendorFulfillments.map((f) => ({
            vendorSlug: f.vendorSlug,
            ...(f.trackingNumber ? { trackingNumber: f.trackingNumber } : {}),
            ...(f.carrier ? { carrier: f.carrier } : {}),
            ...(f.status ? { status: f.status } : {}),
          })),
        }
      : {}),
    items: (order.items ?? []).map((i) => ({
      ...(i.vendorSlug ? { vendorSlug: i.vendorSlug } : {}),
      ...(i.sku ? { sku: i.sku } : {}),
      ...(i.name ? { name: i.name } : {}),
      ...(i.image ? { image: i.image } : {}),
    })),
  };
}

async function queryAllOrdersByIndex(params: {
  indexName: "GSI2" | "GSI3";
  keyConditionExpression: string;
  expressionAttributeValues: Record<string, string>;
  projectionExpression?: string;
  expressionAttributeNames?: Record<string, string>;
  maxPages?: number;
}) {
  const items: StoredOrder[] = [];
  let ExclusiveStartKey: Record<string, unknown> | undefined;
  let pages = 0;
  const maxPages = params.maxPages ?? 200;

  do {
    const result = await docClient.send(
      new QueryCommand({
        TableName: ORDERS_TABLE,
        IndexName: params.indexName,
        KeyConditionExpression: params.keyConditionExpression,
        ExpressionAttributeValues: params.expressionAttributeValues,
        ...(params.projectionExpression
          ? { ProjectionExpression: params.projectionExpression }
          : {}),
        ...(params.expressionAttributeNames
          ? { ExpressionAttributeNames: params.expressionAttributeNames }
          : {}),
        ScanIndexForward: false,
        ExclusiveStartKey,
        Limit: 100,
      })
    );
    items.push(...((result.Items ?? []) as StoredOrder[]));
    ExclusiveStartKey = result.LastEvaluatedKey as Record<string, unknown> | undefined;
    pages += 1;
  } while (ExclusiveStartKey && pages < maxPages);

  return items;
}

export async function listAdminOrders(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();

  const status = event.queryStringParameters?.status;
  const raw = status
    ? await queryAllOrdersByIndex({
        indexName: "GSI3",
        keyConditionExpression: "GSI3PK = :pk",
        expressionAttributeValues: { ":pk": orderKeys.gsi3pk(status) },
        projectionExpression: ADMIN_ORDER_LIST_PROJECTION,
        expressionAttributeNames: ADMIN_ORDER_LIST_ATTR_NAMES,
      })
    : await queryAllOrdersByIndex({
        indexName: "GSI2",
        keyConditionExpression: "GSI2PK = :pk",
        expressionAttributeValues: { ":pk": orderKeys.gsi2pk() },
        projectionExpression: ADMIN_ORDER_LIST_PROJECTION,
        expressionAttributeNames: ADMIN_ORDER_LIST_ATTR_NAMES,
      });

  const orders = raw.map(toAdminOrderListItem);
  return ok({ orders });
}

async function fetchOrder(orderId: string): Promise<StoredOrder | undefined> {
  return resolveOrderByIdOrNumber(orderId) as Promise<StoredOrder | undefined>;
}

export async function getOrder(event: APIGatewayProxyEventV2) {
  const orderId = event.pathParameters?.orderId;
  if (!orderId) return badRequest("Order ID required");

  const order = await fetchOrder(orderId);
  if (!order) return notFound("Order not found");

  // ownership check: admin, matching user, or matching session
  const auth = getAuth(event);
  const sessionId = getSessionId(event);
  const isOwner =
    auth?.isAdmin ||
    (auth?.userId && order.userId === auth.userId) ||
    (sessionId && order.sessionId === sessionId);
  if (!isOwner) return forbidden();

  return ok({ order });
}

export async function getAdminOrder(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();

  const orderId = event.pathParameters?.orderId;
  if (!orderId) return badRequest("Order ID required");

  const order = await fetchOrder(orderId);
  if (!order) return notFound("Order not found");
  return ok({ order });
}

export async function updateOrderStatus(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();

  const orderId = event.pathParameters?.orderId;
  if (!orderId) return badRequest("Order ID required");

  const body = JSON.parse(event.body ?? "{}");
  const parsed = orderStatusUpdateSchema.safeParse(body);
  if (!parsed.success) return badRequest(parsed.error.message);

  const order = await fetchOrder(orderId);
  if (!order) return notFound("Order not found");

  const nextStatus = parsed.data.status ?? order.status;
  if (parsed.data.status && parsed.data.status !== order.status) {
    const allowed = ORDER_STATUS_TRANSITIONS[order.status] ?? [];
    if (!allowed.includes(parsed.data.status)) {
      return badRequest(`Cannot change status from ${order.status} to ${parsed.data.status}`);
    }
  }

  const timestamp = now();

  let vendorFulfillments: VendorFulfillment[] = ensureVendorFulfillments(order);
  if (parsed.data.vendorFulfillments?.length) {
    for (const row of parsed.data.vendorFulfillments) {
      vendorFulfillments = upsertVendorFulfillment(vendorFulfillments, {
        vendorSlug: row.vendorSlug,
        trackingNumber: row.trackingNumber,
        carrier: row.carrier,
        status: row.status,
        updatedAt: timestamp,
      });
    }
  } else if (parsed.data.trackingNumber !== undefined || parsed.data.carrier !== undefined) {
    // Legacy single tracking field → apply to sole vendor (or UsaRakhi when mixed if no OC patch).
    const target =
      vendorFulfillments.length === 1
        ? vendorFulfillments[0]!.vendorSlug
        : vendorFulfillments.find((f) => f.vendorSlug !== "orange-county")?.vendorSlug ??
          vendorFulfillments[0]!.vendorSlug;
    vendorFulfillments = upsertVendorFulfillment(vendorFulfillments, {
      vendorSlug: target,
      trackingNumber: parsed.data.trackingNumber,
      carrier: parsed.data.carrier,
      updatedAt: timestamp,
    });
  }

  const primary = primaryTrackingFromFulfillments(vendorFulfillments);

  // Mixed carts: do not mark whole order shipped until every vendor has an AWB,
  // unless admin explicitly chose shipped (still allowed for override).
  let resolvedStatus = nextStatus;
  if (
    parsed.data.status === ORDER_STATUS.SHIPPED &&
    isMultiVendorOrder(order) &&
    !allVendorsHaveTracking(vendorFulfillments)
  ) {
    return badRequest(
      "This order has multiple vendors. Add tracking for Orange County and UsaRakhi before marking Shipped, or save each vendor tracking first."
    );
  }
  if (
    !parsed.data.status &&
    isMultiVendorOrder(order) &&
    allVendorsHaveTracking(vendorFulfillments) &&
    order.status !== ORDER_STATUS.SHIPPED &&
    order.status !== ORDER_STATUS.DELIVERED &&
    order.status !== ORDER_STATUS.COMPLETE
  ) {
    const allowed = ORDER_STATUS_TRANSITIONS[order.status] ?? [];
    if (allowed.includes(ORDER_STATUS.SHIPPED)) {
      resolvedStatus = ORDER_STATUS.SHIPPED;
    } else if (allowed.includes(ORDER_STATUS.PROCESSING) && anyVendorHasTracking(vendorFulfillments)) {
      resolvedStatus = ORDER_STATUS.PROCESSING;
    }
  } else if (
    !parsed.data.status &&
    isMultiVendorOrder(order) &&
    anyVendorHasTracking(vendorFulfillments) &&
    !allVendorsHaveTracking(vendorFulfillments) &&
    (order.status === ORDER_STATUS.PAID || order.status === ORDER_STATUS.ACCEPTED)
  ) {
    const allowed = ORDER_STATUS_TRANSITIONS[order.status] ?? [];
    if (allowed.includes(ORDER_STATUS.PROCESSING)) {
      resolvedStatus = ORDER_STATUS.PROCESSING;
    }
  }

  const historyEntry: OrderStatusHistoryEntry | null =
    resolvedStatus !== order.status
      ? {
          status: resolvedStatus,
          at: timestamp,
          ...(parsed.data.note
            ? { note: parsed.data.note }
            : resolvedStatus === ORDER_STATUS.SHIPPED && isMultiVendorOrder(order)
              ? { note: "All vendors shipped — order marked shipped" }
              : {}),
        }
      : parsed.data.note
        ? { status: order.status, at: timestamp, note: parsed.data.note }
        : null;

  const updated: StoredOrder = {
    ...order,
    status: resolvedStatus,
    statusHistory: historyEntry
      ? [...(order.statusHistory ?? []), historyEntry]
      : order.statusHistory,
    vendorFulfillments,
    ...(primary.trackingNumber ? { trackingNumber: primary.trackingNumber } : {}),
    ...(primary.carrier ? { carrier: primary.carrier } : {}),
    ...(parsed.data.adminNotes !== undefined && { adminNotes: parsed.data.adminNotes }),
    ...(parsed.data.estimatedDeliveryAt !== undefined && {
      estimatedDeliveryAt: parsed.data.estimatedDeliveryAt,
    }),
    ...(parsed.data.shippingServiceCode !== undefined && {
      shippingServiceCode: parsed.data.shippingServiceCode,
    }),
    ...(parsed.data.shippingServiceName !== undefined && {
      shippingServiceName: parsed.data.shippingServiceName,
    }),
    ...(parsed.data.shippingRateId !== undefined && {
      shippingRateId: parsed.data.shippingRateId,
    }),
    ...(parsed.data.estimatedLabelCost !== undefined && {
      estimatedLabelCost: parsed.data.estimatedLabelCost,
    }),
    ...(parsed.data.labelStatus !== undefined && { labelStatus: parsed.data.labelStatus }),
    ...(parsed.data.labelError !== undefined && { labelError: parsed.data.labelError }),
    ...applyDeliveryReviewSchedule(order, resolvedStatus, timestamp),
    updatedAt: timestamp,
    ...(resolvedStatus !== order.status && {
      GSI3PK: orderKeys.gsi3pk(resolvedStatus),
      GSI3SK: orderKeys.gsi3sk(order.createdAt),
    }),
  };

  await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: updated }));

  const statusChanged = resolvedStatus !== order.status;

  if (statusChanged && resolvedStatus === ORDER_STATUS.REFUNDED) {
    try {
      const { invalidateProductSalesForOrder } = await import("../lib/product-sales-rollups");
      await invalidateProductSalesForOrder(updated);
    } catch (err) {
      console.error("Product sales rollup invalidate failed:", orderId, err);
    }
  }

  if (
    order.status === ORDER_STATUS.PENDING_PAYMENT &&
    resolvedStatus === ORDER_STATUS.CANCELLED
  ) {
    const emailResult = await notifyAdminOrderPaymentFailed(updated);
    if (!emailResult.ok) console.error("Order payment failed email failed:", emailResult.error);
  }

  // Notify customer + order@usarakhi on every status step (accepted → … → complete, cancelled/refunded).
  // Skip pending_payment → cancelled: shopper never paid; admin alert above is enough.
  if (
    statusChanged &&
    !(
      order.status === ORDER_STATUS.PENDING_PAYMENT &&
      resolvedStatus === ORDER_STATUS.CANCELLED
    )
  ) {
    const statusEmailResult = await notifyCustomerOrderStatusChange(updated);
    if (!statusEmailResult.ok && !statusEmailResult.skipped) {
      console.error("Order status email failed:", statusEmailResult.error);
    }
    await notifyReviewRequestAfterStatusChange(updated);
  }

  return ok({ order: updated });
}

function formatAddressForNote(addr: ShippingAddress): string {
  const street = [addr.line1, addr.line2].filter(Boolean).join(", ");
  return `${addr.name}; ${street}; ${addr.city}, ${addr.state} ${addr.postalCode}; ${addr.country}; ${addr.phone}; ${addr.email}`;
}

/** Admin corrects shipping address — history note, customer email, invalidate old USPS label. */
export async function correctOrderAddress(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();

  const orderId = event.pathParameters?.orderId;
  if (!orderId) return badRequest("Order ID required");

  const body = JSON.parse(event.body ?? "{}");
  const parsed = correctOrderAddressSchema.safeParse(body);
  if (!parsed.success) return badRequest(parsed.error.message);

  const order = await fetchOrder(orderId);
  if (!order) return notFound("Order not found");

  const priorCount =
    typeof order.addressCorrectionCount === "number"
      ? order.addressCorrectionCount
      : (order.statusHistory ?? []).filter((h) =>
          (h.note ?? "").toLowerCase().startsWith("address corrected")
        ).length;
  if (priorCount >= MAX_ORDER_ADDRESS_CORRECTIONS) {
    return badRequest(
      `Shipping address can be corrected at most ${MAX_ORDER_ADDRESS_CORRECTIONS} times for this order.`
    );
  }

  const previous = order.shippingAddress;
  const nextAddress: ShippingAddress = {
    ...parsed.data.shippingAddress,
    // Keep gift-from fields unless the admin explicitly sent new ones.
    senderName:
      parsed.data.shippingAddress.senderName?.trim() || previous.senderName,
    senderMessage:
      parsed.data.shippingAddress.senderMessage?.trim() || previous.senderMessage,
    giftMessageOccasion:
      parsed.data.shippingAddress.giftMessageOccasion || previous.giftMessageOccasion,
  };
  const timestamp = now();
  const note = `Address corrected to: ${formatAddressForNote(nextAddress)}`;

  let shipments = order.shipments;
  const targetShipmentId = parsed.data.shipmentId ?? shipments?.[0]?.shipmentId;
  if (shipments?.length && targetShipmentId) {
    shipments = shipments.map((s) =>
      s.shipmentId === targetShipmentId ? { ...s, shippingAddress: nextAddress } : s
    );
  }

  const updatePrimary =
    !order.shipments?.length ||
    !targetShipmentId ||
    targetShipmentId === order.shipments[0]?.shipmentId;

  const previousNotes = (order.adminNotes ?? "").trim();
  const adminNotes = previousNotes
    ? `${previousNotes}\n${timestamp}: ${note}`
    : `${timestamp}: ${note}`;

  // Purchased labels still print the old address — clear so admin rebuys with the correction.
  const hadPurchasedLabel = order.labelStatus === "purchased" || Boolean(order.labelPdfUrl);

  const updated: StoredOrder = {
    ...order,
    ...(updatePrimary ? { shippingAddress: nextAddress } : {}),
    ...(shipments ? { shipments } : {}),
    statusHistory: [
      ...(order.statusHistory ?? []),
      { status: order.status, at: timestamp, note },
    ],
    adminNotes: adminNotes.slice(0, 2000),
    addressValidated: false,
    addressCorrectionCount: priorCount + 1,
    ...(hadPurchasedLabel
      ? {
          labelStatus: "none" as const,
        }
      : {}),
    updatedAt: timestamp,
  };

  // Remove stale label URL key when invalidating
  if (hadPurchasedLabel) {
    delete (updated as { labelPdfUrl?: string }).labelPdfUrl;
    delete (updated as { labelError?: string }).labelError;
  }

  await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: updated }));

  const emailResult = await notifyCustomerAddressCorrected(
    updatePrimary ? updated : { ...updated, shippingAddress: nextAddress },
    updatePrimary ? previous : order.shipments?.find((s) => s.shipmentId === targetShipmentId)?.shippingAddress
  );
  if (!emailResult.ok && !emailResult.skipped) {
    console.error("Address correction email failed:", emailResult.error);
  }

  return ok({
    order: updated,
    emailSent: emailResult.ok,
    labelInvalidated: hadPurchasedLabel,
  });
}

/** Mark an order paid (called by Stripe/Razorpay webhooks + Razorpay verify). */
export async function markOrderPaid(
  orderId: string | undefined,
  payment: { paymentIntentId?: string; razorpayPaymentId?: string }
) {
  if (!orderId) return;
  const order = await fetchOrder(orderId);
  if (!order) return;
  if (order.status === ORDER_STATUS.PAID) return;
  // Only promote unpaid checkouts — avoid clobbering fulfilled orders via late webhooks.
  if (order.status !== ORDER_STATUS.PENDING_PAYMENT) {
    console.warn("markOrderPaid skipped — order not pending_payment", {
      orderId,
      status: order.status,
    });
    return;
  }

  const timestamp = now();
  const updated: StoredOrder = {
    ...order,
    status: ORDER_STATUS.PAID,
    statusHistory: [...(order.statusHistory ?? []), { status: ORDER_STATUS.PAID, at: timestamp }],
    ...(payment.paymentIntentId && { paymentIntentId: payment.paymentIntentId }),
    ...(payment.razorpayPaymentId && { razorpayPaymentId: payment.razorpayPaymentId }),
    updatedAt: timestamp,
    GSI3PK: orderKeys.gsi3pk(ORDER_STATUS.PAID),
    GSI3SK: orderKeys.gsi3sk(order.createdAt),
  };

  await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: updated }));
  if (order.couponCode) {
    await markCouponUsed(order.couponCode, order.orderId);
  }
  await markCartConverted(order.sessionId, order.orderId);
  // Clear cart only after successful payment (not when opening Razorpay/Stripe).
  const cartOwner = order.userId || order.sessionId;
  if (cartOwner) {
    try {
      await clearCartForUser(cartOwner);
    } catch (err) {
      console.error("clearCart after pay failed:", orderId, err);
    }
  }
  await decrementInventoryForOrder(updated);

  const settings = await loadShippingSettings();
  if (
    settings.autoPurchaseOnPayment &&
    updated.shippingServiceCode &&
    updated.labelStatus !== "purchased"
  ) {
    try {
      const label = await purchaseLabelForOrder({
        orderId: updated.orderId,
        shippingAddress: updated.shippingAddress,
        items: updated.items,
        shippingRateId: updated.shippingRateId,
        shippingServiceCode: updated.shippingServiceCode,
      });
      const labeled: StoredOrder = {
        ...updated,
        trackingNumber: label.trackingNumber,
        carrier: "USPS",
        labelPdfUrl: label.labelPdfUrl,
        labelCost: label.labelCost,
        labelStatus: "purchased",
        shippingServiceName: label.shippingServiceName ?? updated.shippingServiceName,
        updatedAt: now(),
      };
      await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: labeled }));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Auto label purchase failed";
      console.error("Auto label purchase failed:", orderId, message);
      const failed: StoredOrder = {
        ...updated,
        labelStatus: "failed",
        labelError: message,
        updatedAt: now(),
      };
      await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: failed }));
    }
  }

  const emailResult = await notifyAdminOrderPaid(updated);
  if (!emailResult.ok) console.error("Order paid email failed:", emailResult.error);

  const { markReminderEmailConverted } = await import("./reminder-emails");
  await markReminderEmailConverted(updated.shippingAddress?.email);

  try {
    const { invalidateProductSalesForOrder } = await import("../lib/product-sales-rollups");
    await invalidateProductSalesForOrder(updated);
  } catch (err) {
    console.error("Product sales rollup invalidate failed:", orderId, err);
  }
}

/** Mark checkout cancelled after failed or abandoned payment. */
export async function markOrderPaymentFailed(
  orderId: string | undefined,
  note?: string
): Promise<void> {
  if (!orderId) return;
  const order = await fetchOrder(orderId);
  if (!order) return;
  if (order.status !== ORDER_STATUS.PENDING_PAYMENT) return;

  const timestamp = now();
  const updated: StoredOrder = {
    ...order,
    status: ORDER_STATUS.CANCELLED,
    statusHistory: [
      ...(order.statusHistory ?? []),
      {
        status: ORDER_STATUS.CANCELLED,
        at: timestamp,
        note: note ?? "Payment failed or cancelled",
      },
    ],
    updatedAt: timestamp,
    GSI3PK: orderKeys.gsi3pk(ORDER_STATUS.CANCELLED),
    GSI3SK: orderKeys.gsi3sk(order.createdAt),
  };

  await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: updated }));
  const emailResult = await notifyAdminOrderPaymentFailed(updated);
  if (!emailResult.ok) console.error("Order payment failed email failed:", emailResult.error);
}

/** Remember a declined or abandoned attempt without closing the order, so checkout can be retried. */
export async function recordPendingPaymentNote(
  orderId: string | undefined,
  note: string
): Promise<void> {
  if (!orderId) return;
  const order = await fetchOrder(orderId);
  if (!order) return;
  if (order.status !== ORDER_STATUS.PENDING_PAYMENT) return;

  const timestamp = now();
  const updated: StoredOrder = {
    ...order,
    statusHistory: [
      ...(order.statusHistory ?? []),
      { status: ORDER_STATUS.PENDING_PAYMENT, at: timestamp, note },
    ],
    updatedAt: timestamp,
  };
  await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: updated }));
}

/** Lookup an order by id (used by Razorpay verify for ownership/amount checks). */
export async function getOrderById(orderId: string): Promise<StoredOrder | undefined> {
  return fetchOrder(orderId);
}

function assertOrderAccess(event: APIGatewayProxyEventV2, order: StoredOrder): boolean {
  const auth = getAuth(event);
  const sessionId = getSessionId(event);
  return Boolean(
    auth?.isAdmin ||
      (auth?.userId && order.userId === auth.userId) ||
      (sessionId && order.sessionId === sessionId)
  );
}

/** Re-create payment for a pending order (retry after failed/cancelled checkout). */
export async function retryOrderPayment(event: APIGatewayProxyEventV2) {
  const orderId = event.pathParameters?.orderId;
  if (!orderId) return badRequest("Order ID required");

  const order = await fetchOrder(orderId);
  if (!order) return notFound("Order not found");
  if (!assertOrderAccess(event, order)) return forbidden();
  if (order.status !== ORDER_STATUS.PENDING_PAYMENT) {
    return badRequest("This order is not awaiting payment");
  }

  const body = JSON.parse(event.body ?? "{}");
  let paymentMethod = (body.paymentMethod as string | undefined) ?? order.paymentProvider ?? "razorpay";
  if (paymentMethod === "stripe" && !STRIPE_PAYMENTS_ENABLED) {
    paymentMethod = "razorpay";
  }

  if (paymentMethod === "stripe" && order.currency !== "USD") {
    return badRequest("Stripe retry requires USD orders");
  }

  const { prepareStripePayment, lookupStripeIntent, stripeSecretKeyMode } = await import(
    "./payments/stripe"
  );
  const { createRazorpayOrder, syncRazorpayCaptureForOrder } = await import("./payments/razorpay");
  const timestamp = now();

  if (paymentMethod === "stripe") {
    if (order.paymentProvider === "razorpay" && order.razorpayOrderId) {
      const synced = await syncRazorpayCaptureForOrder(order.orderId);
      if (synced.synced || synced.alreadyPaid) {
        return badRequest("This order is already paid");
      }
    }
    const payment = await prepareStripePayment(order);
    if (payment.alreadyPaid) {
      await markOrderPaid(order.orderId, { paymentIntentId: payment.paymentIntentId });
      return badRequest("This order is already paid");
    }
    const updated: StoredOrder = {
      ...order,
      paymentProvider: "stripe",
      paymentIntentId: payment.paymentIntentId,
      updatedAt: timestamp,
    };
    delete updated.razorpayOrderId;
    await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: updated }));
    return ok({
      order: updated,
      clientSecret: payment.clientSecret,
      stripeMode: stripeSecretKeyMode(),
    });
  }

  if (order.paymentIntentId) {
    const existing = await lookupStripeIntent(order);
    if (existing.state === "succeeded") {
      await markOrderPaid(order.orderId, { paymentIntentId: existing.paymentIntentId });
      return badRequest("This order is already paid");
    }
  }

  const payment = await createRazorpayOrder(order);
  const updated: StoredOrder = {
    ...order,
    paymentProvider: "razorpay",
    razorpayOrderId: payment.razorpayOrderId,
    updatedAt: timestamp,
  };
  delete updated.paymentIntentId;
  await docClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: updated }));
  return ok({
    order: updated,
    razorpayOrderId: payment.razorpayOrderId,
    razorpayKeyId: payment.keyId,
    ...(payment.qrImageUrl ? { razorpayQrImageUrl: payment.qrImageUrl } : {}),
  });
}

export async function listLeads(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();

  const leads: Record<string, unknown>[] = [];
  let ExclusiveStartKey: Record<string, unknown> | undefined;
  let pages = 0;
  // Newest first, then keep reading so older leads stay in the list with new ones.
  // Cap the payload well under the Lambda 6MB response limit.
  do {
    const result = await docClient.send(
      new QueryCommand({
        TableName: CUSTOMERS_TABLE,
        IndexName: "GSI1",
        KeyConditionExpression: "GSI1PK = :pk",
        ExpressionAttributeValues: { ":pk": customerKeys.gsi1pk() },
        ScanIndexForward: false,
        ExclusiveStartKey,
        Limit: 200,
      })
    );
    leads.push(...((result.Items ?? []) as Record<string, unknown>[]));
    ExclusiveStartKey = result.LastEvaluatedKey as Record<string, unknown> | undefined;
    pages += 1;
  } while (ExclusiveStartKey && pages < 15 && leads.length < 3000);

  return ok({ leads });
}

export async function updateLead(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();

  const body = JSON.parse(event.body ?? "{}");
  const parsed = updateLeadSchema.safeParse(body);
  if (!parsed.success) return badRequest(parsed.error.message);

  const { sessionId, createdAt, ...fields } = parsed.data;
  const existing = await docClient.send(
    new GetCommand({
      TableName: CUSTOMERS_TABLE,
      Key: {
        PK: customerKeys.pk(sessionId),
        SK: customerKeys.leadSk(createdAt),
      },
    })
  );
  if (!existing.Item) return notFound("Lead not found");

  const timestamp = now();
  const updated = {
    ...existing.Item,
    ...fields,
    updatedAt: timestamp,
  };

  await docClient.send(new PutCommand({ TableName: CUSTOMERS_TABLE, Item: updated }));
  return ok({ lead: updated });
}
