import { z } from "zod";
import { cartItemSchema } from "./cart";
import { emailAddressSchema } from "../lib/email-address";
import { ORDER_STATUS } from "../constants";
import { checkoutAttributionSchema, orderAttributionSchema } from "./attribution";
import { reviewNotificationLogEntrySchema } from "./review-request";

/** International phone: 10–15 digits; allows +, spaces, dashes, parentheses. */
export function isValidShippingPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!trimmed) return false;
  if (!/^\+?[\d\s().-]{10,22}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

const phoneSchema = z
  .string()
  .trim()
  .min(1, "Phone number is required")
  .refine(isValidShippingPhone, {
    message: "Enter a valid phone number with country code (e.g. +1 408 555 0100 or +91 98765 43210)",
  });

export const shippingAddressSchema = z.object({
  name: z.string().min(1),
  line1: z.string().min(1),
  line2: z.string().optional(),
  city: z.string().min(1),
  state: z.string().min(1),
  postalCode: z.string().min(1),
  country: z.string().min(2).max(2),
  phone: phoneSchema,
  email: z.string().email(),
  /** Buyer name — shown on the shipping label so the recipient knows who sent the gift. */
  senderName: z.string().trim().max(80).optional(),
  /** Personal note — printed on the shipping label. Only the selected message is stored. */
  senderMessage: z.string().trim().max(500).optional(),
  /** Which gift-message option the customer chose. */
  giftMessageOccasion: z.enum(["christmas", "new-year", "valentines", "custom"]).optional(),
});

export const GIFT_MESSAGE_MAX_LENGTH = 500;

export const GIFT_MESSAGE_PRESETS = {
  christmas: "Merry Christmas! Wishing you joy, love, and happiness this festive season.",
  "new-year": "Happy New Year! May this year bring you happiness, success, and beautiful memories.",
  valentines: "Happy Valentine's Day! Sending you love and warm wishes on this special day.",
} as const;

export const GIFT_MESSAGE_OCCASION_LABELS = {
  christmas: "Christmas Message",
  "new-year": "New Year Message",
  valentines: "Valentine's Day Message",
  custom: "Write Your Own Message",
} as const;

export type GiftMessageOccasion = keyof typeof GIFT_MESSAGE_OCCASION_LABELS;

export function inferGiftMessageOccasion(message: string | undefined | null): GiftMessageOccasion {
  const trimmed = (message ?? "").trim();
  for (const key of ["christmas", "new-year", "valentines"] as const) {
    if (trimmed === GIFT_MESSAGE_PRESETS[key]) return key;
  }
  return "custom";
}

export const DEFAULT_SENDER_MESSAGE = GIFT_MESSAGE_PRESETS.christmas;

export const checkoutShippingAddressSchema = shippingAddressSchema.extend({
  email: emailAddressSchema,
  senderName: z
    .string()
    .trim()
    .min(1, "Sender name is required")
    .max(80, "Sender name is too long"),
  senderMessage: z.preprocess(
    (value) => {
      if (typeof value !== "string") return value;
      const trimmed = value.trim();
      return trimmed.length > 0 ? trimmed : undefined;
    },
    z.string().max(500, "Message is too long (max 500 characters)").optional()
  ),
});

/** Line assignment for a checkout shipment (must partition the cart). */
export const checkoutShipmentItemSchema = z.object({
  productSlug: z.string().min(1),
  quantity: z.number().int().positive(),
});

export const checkoutShipmentSchema = z.object({
  shippingAddress: checkoutShippingAddressSchema,
  items: z.array(checkoutShipmentItemSchema).min(1),
});

export const checkoutSchema = z.object({
  shippingAddress: checkoutShippingAddressSchema,
  /**
   * Optional multi-address split. When omitted, the whole cart ships to
   * `shippingAddress`. When present, must cover every cart line exactly once.
   */
  shipments: z.array(checkoutShipmentSchema).min(1).max(40).optional(),
  paymentMethod: z.enum(["stripe", "razorpay"]),
  /** Customer-selected display/checkout currency (from currency switcher). */
  checkoutCurrency: z.enum(["USD", "INR"]).optional(),
  /** Live USD→INR rate shown to the customer (optional; server validates). */
  usdInrRate: z.number().positive().max(200).optional(),
  /** Welcome or promo coupon (e.g. RAKHI-ABC123). */
  couponCode: z.string().min(4).max(32).optional(),
  /** Customer-requested delivery date (YYYY-MM-DD). Weekends and U.S. holidays are rejected. */
  preferredDeliveryDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD")
    .optional(),
  /**
   * Checkout shipping speed:
   * - standard — UsaRakhi $15 min (top-up below); Orange County always free
   * - three_day / two_day — historical orders only (not offered)
   */
  shippingOption: z
    .enum([
      "standard",
      "three_day",
      "two_day",
      "cake_next_day",
      "cake_second_day",
      "cake_saturday_next_day",
    ])
    .optional(),
  /** Customer override — must match a returned rate. */
  shippingServiceCode: z.string().optional(),
  shippingRateId: z.string().optional(),
  /** First/last-touch marketing attribution snapshot from the browser. */
  attribution: checkoutAttributionSchema.optional(),
});

/** Persisted per-delivery package on an order. */
export const orderShipmentSchema = z.object({
  shipmentId: z.string(),
  shippingAddress: shippingAddressSchema,
  items: z.array(cartItemSchema).min(1),
  subtotal: z.number(),
  shipping: z.number().default(0),
  trackingNumber: z.string().optional(),
  carrier: z.string().optional(),
  shippingServiceCode: z.string().optional(),
  shippingServiceName: z.string().optional(),
  shippingRateId: z.string().optional(),
  estimatedLabelCost: z.number().optional(),
  labelCost: z.number().optional(),
  labelPdfUrl: z.string().optional(),
  labelStatus: z.enum(["none", "queued", "purchased", "failed"]).optional(),
  labelError: z.string().optional(),
});

const orderStatusEnum = z.enum([
  ORDER_STATUS.PENDING_PAYMENT,
  ORDER_STATUS.PAID,
  ORDER_STATUS.ACCEPTED,
  ORDER_STATUS.ON_HOLD,
  ORDER_STATUS.PROCESSING,
  ORDER_STATUS.SHIPPED,
  ORDER_STATUS.IN_TRANSIT,
  ORDER_STATUS.OUT_FOR_DELIVERY,
  ORDER_STATUS.DELIVERY_EXCEPTION,
  ORDER_STATUS.DELIVERED,
  ORDER_STATUS.COMPLETE,
  ORDER_STATUS.CANCELLED,
  ORDER_STATUS.REFUNDED,
]);

export const trackingEventSchema = z.object({
  date: z.string(),
  description: z.string(),
  location: z.string().optional(),
  code: z.string().optional(),
});

export const orderStatusHistoryEntrySchema = z.object({
  status: orderStatusEnum,
  at: z.string(),
  note: z.string().optional(),
});

export const orderSchema = z.object({
  orderId: z.string(),
  /**
   * Human-readable order number for staff, customers, and vendors.
   * Orange County fulfill orders: OC10001…
   * All other UsaRakhi orders: US10001…
   */
  orderNumber: z.string().optional(),
  userId: z.string().optional(),
  sessionId: z.string().optional(),
  items: z.array(cartItemSchema),
  subtotal: z.number(),
  discount: z.number().default(0),
  couponCode: z.string().optional(),
  shipping: z.number().default(0),
  tax: z.number().default(0),
  total: z.number(),
  currency: z.enum(["USD", "INR"]),
  /** Distinct vendorSlug values present on line items (for vendor order APIs). */
  vendorSlugs: z.array(z.string()).optional(),
  status: orderStatusEnum,
  statusHistory: z.array(orderStatusHistoryEntrySchema).optional(),
  /** Primary / first delivery address (always set; mirrors shipments[0] when multi). */
  shippingAddress: shippingAddressSchema,
  /** Multi-address deliveries. Omitted on older single-address orders. */
  shipments: z.array(orderShipmentSchema).optional(),
  paymentProvider: z.enum(["stripe", "razorpay"]).optional(),
  paymentIntentId: z.string().optional(),
  razorpayOrderId: z.string().optional(),
  razorpayPaymentId: z.string().optional(),
  trackingNumber: z.string().optional(),
  carrier: z.string().optional(),
  /** Normalized carrier phase from last sync (label_created|shipped|in_transit|…). */
  carrierTrackingStatus: z.string().max(80).optional(),
  /** Human-readable carrier summary (e.g. Delivered, In/At Mailbox). */
  carrierStatusDetail: z.string().max(500).optional(),
  /** ISO timestamp of last successful/attempted carrier sync. */
  lastTrackingSyncAt: z.string().optional(),
  /** Last sync error message (cleared on success). */
  lastTrackingSyncError: z.string().max(500).optional(),
  /** Append-only carrier scan events (deduped). */
  trackingEvents: z.array(trackingEventSchema).max(50).optional(),
  /** Last order.status for which a customer status email was sent (dedupe). */
  lastTrackingNotificationStatus: z.string().optional(),
  /**
   * Per-vendor fulfillment (tracking) for mixed Orange County + UsaRakhi carts.
   * Legacy single-vendor orders may only have top-level trackingNumber/carrier.
   */
  vendorFulfillments: z
    .array(
      z.object({
        vendorSlug: z.string().min(1).max(80),
        trackingNumber: z.string().optional(),
        carrier: z.string().optional(),
        status: z.enum(["pending", "processing", "shipped", "delivered"]).optional(),
        updatedAt: z.string().optional(),
      })
    )
    .optional(),
  /** Last shipment status string received from vendor tracking API (e.g. in_transit). */
  vendorShipmentStatus: z.string().max(80).optional(),
  adminNotes: z.string().max(2000).optional(),
  estimatedDeliveryAt: z.string().optional(),
  deliveredAt: z.string().optional(),
  /** ISO timestamp when post-delivery review request should send (set on first Delivered/Complete). */
  reviewEmailDueAt: z.string().optional(),
  /** Set only after the SMTP/transactional provider returns success (idempotency). */
  reviewEmailSentAt: z.string().optional(),
  /** Last review-email error (cleared on success). */
  reviewEmailLastError: z.string().max(500).optional(),
  /** Set when email cannot be sent (missing/invalid address) — not a Failed send. */
  reviewEmailUnavailableAt: z.string().optional(),
  reviewEmailLastAttemptAt: z.string().optional(),
  reviewEmailProvider: z.string().max(80).optional(),
  reviewEmailMessageId: z.string().max(200).optional(),
  reviewEmailProviderStatus: z.string().max(300).optional(),
  /** In-progress lock so concurrent cron/admin retries do not double-send. */
  reviewEmailSendingAt: z.string().optional(),
  /** Set only after the WhatsApp provider returns success (idempotency). */
  reviewWhatsAppSentAt: z.string().optional(),
  /** Set when WhatsApp cannot be sent (no valid phone) — not a Failed send. */
  reviewWhatsAppSkippedAt: z.string().optional(),
  /** Last review-WhatsApp error (cleared on success/skip). */
  reviewWhatsAppLastError: z.string().max(500).optional(),
  reviewWhatsAppLastAttemptAt: z.string().optional(),
  reviewWhatsAppProvider: z.string().max(80).optional(),
  reviewWhatsAppMessageId: z.string().max(200).optional(),
  reviewWhatsAppProviderStatus: z.string().max(300).optional(),
  reviewWhatsAppSendingAt: z.string().optional(),
  /** Append-only review-request send attempts (email + WhatsApp). */
  reviewNotificationLog: z.array(reviewNotificationLogEntrySchema).max(30).optional(),
  /** Last pending-payment reminder send time (ISO). */
  pendingPaymentReminderLastSentAt: z.string().optional(),
  /** America/New_York calendar day (YYYY-MM-DD) of last pending-payment reminder. */
  pendingPaymentReminderLastDateKey: z.string().optional(),
  /** How many pending-payment reminder emails have been sent. */
  pendingPaymentReminderCount: z.number().int().min(0).optional(),
  /** USPS rate-shopping metadata (customer may still pay $0 when mode is free). */
  shippingServiceCode: z.string().optional(),
  shippingServiceName: z.string().optional(),
  shippingRateId: z.string().optional(),
  /** Customer-selected checkout speed (standard / three_day / two_day). */
  shippingOption: z
    .enum([
      "standard",
      "three_day",
      "two_day",
      "cake_next_day",
      "cake_second_day",
      "cake_saturday_next_day",
    ])
    .optional(),
  estimatedLabelCost: z.number().optional(),
  labelCost: z.number().optional(),
  labelPdfUrl: z.string().optional(),
  labelStatus: z.enum(["none", "queued", "purchased", "failed"]).optional(),
  labelError: z.string().optional(),
  addressValidated: z.boolean().optional(),
  /** How many times admins have corrected the shipping address (max 3). */
  addressCorrectionCount: z.number().int().min(0).max(10).optional(),
  /**
   * Marketing attribution snapshot (first/last/assisted touch).
   * Stored on the order so Order Route survives analytics event TTL.
   */
  attribution: orderAttributionSchema.optional(),
});

/** Max shipping-address corrections an admin may apply per order. */
export const MAX_ORDER_ADDRESS_CORRECTIONS = 3;

/** Admin order status update payload. */
export const orderStatusUpdateSchema = z.object({
  status: orderStatusEnum.optional(),
  trackingNumber: z.string().optional(),
  carrier: z.string().optional(),
  /** Upsert per-vendor tracking (mixed OC + UsaRakhi orders). */
  vendorFulfillments: z
    .array(
      z.object({
        vendorSlug: z.string().min(1).max(80),
        trackingNumber: z.string().optional(),
        carrier: z.string().optional(),
        status: z.enum(["pending", "processing", "shipped", "delivered"]).optional(),
      })
    )
    .optional(),
  note: z.string().max(500).optional(),
  adminNotes: z.string().max(2000).optional(),
  estimatedDeliveryAt: z.string().optional(),
  shippingServiceCode: z.string().optional(),
  shippingServiceName: z.string().optional(),
  shippingRateId: z.string().optional(),
  estimatedLabelCost: z.number().optional(),
  labelStatus: z.enum(["none", "queued", "purchased", "failed"]).optional(),
  labelError: z.string().optional(),
});

/** Admin corrects shipping address (customer request). Invalidates purchased labels. */
export const correctOrderAddressSchema = z.object({
  shippingAddress: shippingAddressSchema,
  /** When set, also update this multi-address shipment; otherwise primary + first shipment. */
  shipmentId: z.string().min(1).optional(),
});

export type ShippingAddress = z.infer<typeof shippingAddressSchema>;
export type CheckoutShipment = z.infer<typeof checkoutShipmentSchema>;
export type OrderShipment = z.infer<typeof orderShipmentSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type OrderStatusUpdate = z.infer<typeof orderStatusUpdateSchema>;
export type CorrectOrderAddressInput = z.infer<typeof correctOrderAddressSchema>;
export type OrderStatusHistoryEntry = z.infer<typeof orderStatusHistoryEntrySchema>;
export type Order = z.infer<typeof orderSchema> & {
  createdAt: string;
  updatedAt: string;
};
