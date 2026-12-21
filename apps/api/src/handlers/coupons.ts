import { GetCommand, PutCommand, QueryCommand, ScanCommand, TransactWriteCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { randomBytes } from "crypto";
import {
  couponValidateSchema,
  createAdminCouponSchema,
  couponKeys,
  WELCOME_COUPON_HOURS,
  isValidEmailAddress,
  ABANDONED_CART_COUPON_HOURS,
  ABANDONED_CART_DISCOUNT_PERCENT,
  adminCouponHoursForDiscount,
  isAdminConfirmedSaleDiscount,
  pickDailyDealDiscount,
  dailyDealDayKey,
  normalizeName,
  normalizePhone,
  type CouponValidationResult,
  type WelcomeCoupon,
  type StoreCoupon,
  type DailyDealPercent,
} from "@hr-ecom/shared";
import { collectQueryPages } from "../lib/collect-scan-pages";
import { mergeListedCoupons } from "../lib/coupon-list";
import { docClient, CONFIG_TABLE, now } from "../lib/db";
import { ok, badRequest, forbidden, unauthorized, serverError } from "../lib/response";
import { requireAdmin } from "../lib/auth";
import { sendAdminAbandonedCouponEmails } from "../lib/email";
import {
  abandonedCouponWhatsAppMessage,
  sendWhatsAppMessage,
} from "../lib/whatsapp";

function couponFeedItem(coupon: StoreCoupon & { phone?: string; dayKey?: string }) {
  return {
    ...coupon,
    PK: couponKeys.feedPk(coupon.source),
    SK: couponKeys.feedSk(coupon.createdAt, coupon.code),
  };
}

function generateCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(6);
  let suffix = "";
  for (let i = 0; i < 6; i++) suffix += chars[bytes[i]! % chars.length];
  return `GIFT-${suffix}`;
}

function welcomeExpiresAt(from = new Date()): string {
  return new Date(from.getTime() + WELCOME_COUPON_HOURS * 60 * 60 * 1000).toISOString();
}

function normalizeEmail(email?: string | null): string | undefined {
  const trimmed = email?.trim().toLowerCase();
  if (!trimmed || !isValidEmailAddress(trimmed)) return undefined;
  return trimmed;
}

function spinCustomerName(name?: string | null): string | undefined {
  const cleaned = normalizeName(name);
  if (!cleaned || cleaned.length < 2) return undefined;
  return cleaned.slice(0, 80);
}

/** Index key is the last 10 digits. The coupon keeps the country code when the customer sent one. */
function spinPhone(raw: string): { key: string; display: string } {
  const key = normalizePhone(raw);
  if (!key) throw new Error("Enter a valid mobile number to spin");
  const digits = raw.replace(/\D/g, "");
  const display = digits.length > key.length || raw.trim().startsWith("+") ? `+${digits}` : raw.trim();
  return { key, display };
}

type CouponContact = { email?: string; phone?: string };

type WelcomeCouponIssueResult = {
  code: string;
  expiresAt: string;
  discountPercent: number;
  reused: boolean;
  /** True when this phone (or email) already claimed a spin for today's calendar day. */
  alreadyClaimedToday?: boolean;
};

async function getConfigItem(pk: string, sk: string): Promise<Record<string, unknown> | undefined> {
  const existing = await docClient.send(
    new GetCommand({
      TableName: CONFIG_TABLE,
      Key: { PK: pk, SK: sk },
    })
  );
  return existing.Item as Record<string, unknown> | undefined;
}

async function getWelcomePhoneRecord(phoneDigits: string) {
  return getConfigItem(couponKeys.welcomePhonePk(phoneDigits), couponKeys.welcomePhoneSk());
}

async function getWelcomeEmailRecord(email: string) {
  return getConfigItem(couponKeys.welcomeEmailPk(email), couponKeys.welcomeEmailSk());
}

async function getActiveWelcomeCouponForContact(
  contact: CouponContact,
  code = ""
): Promise<WelcomeCouponIssueResult | null> {
  const activeCode =
    code ||
    ((contact.phone
      ? (await getWelcomePhoneRecord(contact.phone))?.code
      : undefined) as string | undefined) ||
    ((contact.email
      ? (await getWelcomeEmailRecord(contact.email))?.code
      : undefined) as string | undefined);
  if (!activeCode) return null;

  const active = await validateCouponRecord(activeCode, contact);
  if (!active.valid) return null;

  return {
    code: active.code!,
    expiresAt: active.expiresAt!,
    discountPercent: active.discountPercent!,
    reused: true,
  };
}

export async function validateCouponRecord(
  code: string,
  contact: string | CouponContact
): Promise<CouponValidationResult> {
  const normalizedCode = code.trim().toUpperCase();
  const email =
    typeof contact === "string" ? normalizeEmail(contact) : normalizeEmail(contact.email);
  const phone =
    typeof contact === "string" ? undefined : normalizePhone(contact.phone);

  const result = await docClient.send(
    new GetCommand({
      TableName: CONFIG_TABLE,
      Key: { PK: couponKeys.pk(normalizedCode), SK: couponKeys.sk() },
    })
  );

  const coupon = result.Item as StoreCoupon | undefined;
  if (!coupon) {
    return { valid: false, error: "Invalid coupon code" };
  }

  if (coupon.usedAt) {
    return { valid: false, error: "This coupon has already been used" };
  }

  if (new Date(coupon.expiresAt).getTime() < Date.now()) {
    return { valid: false, error: "This coupon has expired" };
  }

  const couponEmail = normalizeEmail(coupon.email);
  const couponPhone = normalizePhone(coupon.phone);
  const emailMatch = Boolean(email && couponEmail && email === couponEmail);
  const phoneMatch = Boolean(phone && couponPhone && phone === couponPhone);

  if (!emailMatch && !phoneMatch) {
    return {
      valid: false,
      error: "This coupon is registered to a different phone number or email",
    };
  }

  return {
    valid: true,
    code: coupon.code,
    discountPercent: coupon.discountPercent,
    expiresAt: coupon.expiresAt,
  };
}

type SpinContactDetails = {
  phone?: string;
  email?: string;
  name?: string;
  countryIso?: string;
  countryCode?: string;
};

/** Fill blank name, email, or a fuller phone on a coupon the customer already claimed. */
async function attachSpinContact(code: string, details: SpinContactDetails): Promise<void> {
  const normalizedCode = code.trim().toUpperCase();
  const existing = await getConfigItem(couponKeys.pk(normalizedCode), couponKeys.sk());
  if (!existing) return;

  const sets: string[] = [];
  const values: Record<string, string> = {};
  const names: Record<string, string> = {};
  const email = normalizeEmail(details.email);
  const customerName = spinCustomerName(details.name);
  const phone = details.phone?.trim();

  if (email && !existing.email) {
    values[":email"] = email;
    sets.push("email = :email");
  }
  if (customerName && !existing.name) {
    names["#nm"] = "name";
    values[":name"] = customerName;
    sets.push("#nm = :name");
  }
  if (
    phone &&
    normalizePhone(phone) &&
    normalizePhone(phone) === normalizePhone(String(existing.phone ?? phone)) &&
    phone.length > String(existing.phone ?? "").length
  ) {
    values[":phone"] = phone;
    sets.push("phone = :phone");
  }
  if (details.countryIso && !existing.countryIso) {
    values[":countryIso"] = details.countryIso;
    sets.push("countryIso = :countryIso");
  }
  if (details.countryCode && !existing.countryCode) {
    values[":countryCode"] = details.countryCode;
    sets.push("countryCode = :countryCode");
  }
  if (!sets.length) return;

  const update = {
    TableName: CONFIG_TABLE,
    UpdateExpression: `SET ${sets.join(", ")}`,
    ExpressionAttributeValues: values,
    ...(Object.keys(names).length ? { ExpressionAttributeNames: names } : {}),
  };

  await docClient.send(
    new UpdateCommand({
      ...update,
      Key: { PK: couponKeys.pk(normalizedCode), SK: couponKeys.sk() },
    })
  );

  const createdAt = existing.createdAt;
  const source = existing.source;
  if (
    typeof createdAt === "string" &&
    (source === "welcome" || source === "admin" || source === "abandoned")
  ) {
    await docClient
      .send(
        new UpdateCommand({
          ...update,
          Key: {
            PK: couponKeys.feedPk(source),
            SK: couponKeys.feedSk(createdAt, normalizedCode),
          },
        })
      )
      .catch(() => {
        /* feed row is optional for coupons created before the list index existed */
      });
  }
}

async function finishExistingSpin(
  result: WelcomeCouponIssueResult,
  details: SpinContactDetails
): Promise<WelcomeCouponIssueResult> {
  await attachSpinContact(result.code, details).catch((err) => {
    console.error("attachSpinContact failed", err);
  });
  return result;
}

/**
 * Discount of the Day — spin result.
 * One coupon per phone per calendar day (America/New_York); valid for WELCOME_COUPON_HOURS.
 * Email is optional (used for delivery of the code when provided).
 */
function spinCountryIso(raw?: string | null): string | undefined {
  const iso = raw?.trim().toUpperCase();
  return iso && /^[A-Z]{2}$/.test(iso) ? iso : undefined;
}

function spinCountryCode(phoneDisplay: string, countryIso?: string): string | undefined {
  const digits = phoneDisplay.replace(/\D/g, "");
  if (phoneDisplay.trim().startsWith("+") && digits.length > 10) {
    const local = digits.slice(-10);
    const dial = digits.slice(0, digits.length - local.length);
    if (dial) return `+${dial}`;
  }
  if (countryIso === "IN") return "+91";
  if (countryIso === "US" || countryIso === "CA") return "+1";
  return undefined;
}

export async function issueWelcomeCoupon(input: {
  phone: string;
  email?: string;
  name?: string;
  sessionId?: string;
  countryIso?: string;
  /** Client spin result — accepted only if 6|7|8|10 so animation can start instantly. */
  discountPercent?: number;
}): Promise<WelcomeCouponIssueResult> {
  const { key: phone, display: phoneDisplay } = spinPhone(input.phone);
  const email = normalizeEmail(input.email);
  const customerName = spinCustomerName(input.name);
  const countryIso = spinCountryIso(input.countryIso);
  const countryCode = spinCountryCode(phoneDisplay, countryIso);
  const timestamp = now();
  const dayKey = dailyDealDayKey();
  const contact: CouponContact = { phone, email };
  const details: SpinContactDetails = {
    phone: phoneDisplay,
    ...(email ? { email } : {}),
    ...(customerName ? { name: customerName } : {}),
    ...(countryIso ? { countryIso } : {}),
    ...(countryCode ? { countryCode } : {}),
  };

  const phoneRecord = await getWelcomePhoneRecord(phone);
  const existingCode = phoneRecord?.code as string | undefined;
  const existingDayKey = phoneRecord?.dayKey as string | undefined;

  if (existingDayKey === dayKey && existingCode) {
    const active = await getActiveWelcomeCouponForContact(contact, existingCode);
    if (active) {
      return finishExistingSpin({ ...active, alreadyClaimedToday: true }, details);
    }
    return finishExistingSpin(
      {
        code: existingCode,
        expiresAt: (phoneRecord?.expiresAt as string) ?? timestamp,
        discountPercent: Number(phoneRecord?.discountPercent ?? 0),
        reused: true,
        alreadyClaimedToday: true,
      },
      details
    );
  }

  // Legacy email-only spins: if this email already claimed today, reuse that claim.
  if (email) {
    const emailRecord = await getWelcomeEmailRecord(email);
    if (emailRecord?.dayKey === dayKey && emailRecord.code) {
      const active = await getActiveWelcomeCouponForContact(
        { email },
        emailRecord.code as string
      );
      if (active) return finishExistingSpin({ ...active, alreadyClaimedToday: true }, details);
      return finishExistingSpin(
        {
          code: emailRecord.code as string,
          expiresAt: (emailRecord.expiresAt as string) ?? timestamp,
          discountPercent: Number(emailRecord.discountPercent ?? 0),
          reused: true,
          alreadyClaimedToday: true,
        },
        details
      );
    }
  }

  const existingActive = await getActiveWelcomeCouponForContact(contact, existingCode);
  if (existingActive) {
    return finishExistingSpin({ ...existingActive, alreadyClaimedToday: false }, details);
  }

  // Always issue maximum Discount of the Day (10%), regardless of client spin hint.
  const discountPercent: DailyDealPercent = pickDailyDealDiscount();
  const expiresAt = welcomeExpiresAt();
  const code = generateCode();
  const coupon: WelcomeCoupon & { PK: string; SK: string } = {
    PK: couponKeys.pk(code),
    SK: couponKeys.sk(),
    code,
    ...(email ? { email } : {}),
    ...(customerName ? { name: customerName } : {}),
    phone: phoneDisplay,
    ...(countryIso ? { countryIso } : {}),
    ...(countryCode ? { countryCode } : {}),
    discountPercent,
    expiresAt,
    createdAt: timestamp,
    sessionId: input.sessionId,
    source: "welcome",
    dayKey,
  };
  const couponFeed = couponFeedItem(coupon);

  const phoneIndex = {
    PK: couponKeys.welcomePhonePk(phone),
    SK: couponKeys.welcomePhoneSk(),
    code,
    expiresAt,
    createdAt: timestamp,
    phone: phoneDisplay,
    ...(email ? { email } : {}),
    ...(customerName ? { name: customerName } : {}),
    ...(countryIso ? { countryIso } : {}),
    ...(countryCode ? { countryCode } : {}),
    dayKey,
    discountPercent,
  };

  try {
    const transactItems: {
      Put: {
        TableName: string;
        Item: Record<string, unknown>;
        ConditionExpression: string;
        ExpressionAttributeValues?: Record<string, string>;
      };
    }[] = [
      {
        Put: {
          TableName: CONFIG_TABLE,
          Item: coupon,
          ConditionExpression: "attribute_not_exists(PK)",
        },
      },
      {
        Put: {
          TableName: CONFIG_TABLE,
          Item: phoneIndex,
          ConditionExpression:
            "attribute_not_exists(PK) OR attribute_not_exists(dayKey) OR dayKey <> :today OR expiresAt < :now",
          ExpressionAttributeValues: {
            ":today": dayKey,
            ":now": timestamp,
          },
        },
      },
    ];

    transactItems.push({
      Put: {
        TableName: CONFIG_TABLE,
        Item: couponFeed,
        ConditionExpression: "attribute_not_exists(SK)",
      },
    });

    if (email) {
      transactItems.push({
        Put: {
          TableName: CONFIG_TABLE,
          Item: {
            PK: couponKeys.welcomeEmailPk(email),
            SK: couponKeys.welcomeEmailSk(),
            code,
            expiresAt,
            createdAt: timestamp,
            email,
            phone: phoneDisplay,
            ...(customerName ? { name: customerName } : {}),
            ...(countryIso ? { countryIso } : {}),
            ...(countryCode ? { countryCode } : {}),
            dayKey,
            discountPercent,
          },
          ConditionExpression:
            "attribute_not_exists(PK) OR attribute_not_exists(dayKey) OR dayKey <> :today OR expiresAt < :now",
          ExpressionAttributeValues: {
            ":today": dayKey,
            ":now": timestamp,
          },
        },
      });
    }

    await docClient.send(new TransactWriteCommand({ TransactItems: transactItems }));
  } catch {
    const activeCoupon = await getActiveWelcomeCouponForContact(contact);
    if (activeCoupon) return finishExistingSpin({ ...activeCoupon, alreadyClaimedToday: true }, details);
    const again = await getWelcomePhoneRecord(phone);
    if (again?.dayKey === dayKey && again.code) {
      return finishExistingSpin(
        {
          code: again.code as string,
          expiresAt: (again.expiresAt as string) ?? timestamp,
          discountPercent: Number(again.discountPercent ?? 0),
          reused: true,
          alreadyClaimedToday: true,
        },
        details
      );
    }
    throw new Error("Could not issue discount coupon");
  }

  return { code, expiresAt, discountPercent, reused: false, alreadyClaimedToday: false };
}

export async function issueAbandonedCartCoupon(input: {
  email: string;
  sessionId?: string;
}): Promise<{ code: string; expiresAt: string; discountPercent: number }> {
  const email = normalizeEmail(input.email);
  if (!email) throw new Error("Email is required for abandoned cart coupon");
  const timestamp = now();
  const expiresAt = new Date(
    Date.now() + ABANDONED_CART_COUPON_HOURS * 60 * 60 * 1000
  ).toISOString();

  const existing = await docClient.send(
    new GetCommand({
      TableName: CONFIG_TABLE,
      Key: { PK: couponKeys.abandonedEmailPk(email), SK: couponKeys.abandonedEmailSk() },
    })
  );

  const activeCode = existing.Item?.code as string | undefined;
  if (activeCode) {
    const active = await validateCouponRecord(activeCode, email);
    if (active.valid) {
      return {
        code: active.code!,
        expiresAt: active.expiresAt!,
        discountPercent: active.discountPercent!,
      };
    }
  }

  const code = generateCode();
  const coupon: StoreCoupon & { PK: string; SK: string } = {
    PK: couponKeys.pk(code),
    SK: couponKeys.sk(),
    code,
    email,
    discountPercent: ABANDONED_CART_DISCOUNT_PERCENT,
    expiresAt,
    createdAt: timestamp,
    sessionId: input.sessionId,
    source: "abandoned",
  };

  await docClient.send(
    new TransactWriteCommand({
      TransactItems: [
        {
          Put: {
            TableName: CONFIG_TABLE,
            Item: coupon,
            ConditionExpression: "attribute_not_exists(PK)",
          },
        },
        {
          Put: {
            TableName: CONFIG_TABLE,
            Item: couponFeedItem(coupon),
            ConditionExpression: "attribute_not_exists(SK)",
          },
        },
      ],
    })
  );
  await docClient.send(
    new PutCommand({
      TableName: CONFIG_TABLE,
      Item: {
        PK: couponKeys.abandonedEmailPk(email),
        SK: couponKeys.abandonedEmailSk(),
        code,
        expiresAt,
        createdAt: timestamp,
        email,
      },
    })
  );

  return { code, expiresAt, discountPercent: ABANDONED_CART_DISCOUNT_PERCENT };
}

export async function markCouponUsed(code: string, orderId: string): Promise<void> {
  const normalizedCode = code.trim().toUpperCase();
  const timestamp = now();

  const existing = await docClient
    .send(
      new GetCommand({
        TableName: CONFIG_TABLE,
        Key: { PK: couponKeys.pk(normalizedCode), SK: couponKeys.sk() },
        ConsistentRead: true,
      })
    )
    .catch(() => undefined);

  await docClient.send(
    new UpdateCommand({
      TableName: CONFIG_TABLE,
      Key: { PK: couponKeys.pk(normalizedCode), SK: couponKeys.sk() },
      UpdateExpression: "SET usedAt = :usedAt, orderId = :orderId",
      ConditionExpression: "attribute_exists(PK) AND attribute_not_exists(usedAt)",
      ExpressionAttributeValues: {
        ":usedAt": timestamp,
        ":orderId": orderId,
      },
    })
  ).catch(() => {
    /* already used or missing — non-blocking */
  });

  const createdAt = existing?.Item?.createdAt;
  const source = existing?.Item?.source;
  if (typeof createdAt === "string" && (source === "welcome" || source === "admin" || source === "abandoned")) {
    await docClient
      .send(
        new UpdateCommand({
          TableName: CONFIG_TABLE,
          Key: {
            PK: couponKeys.feedPk(source),
            SK: couponKeys.feedSk(createdAt, normalizedCode),
          },
          UpdateExpression: "SET usedAt = :usedAt, orderId = :orderId",
          ExpressionAttributeValues: {
            ":usedAt": timestamp,
            ":orderId": orderId,
          },
        })
      )
      .catch(() => {
        /* feed row is optional for coupons created before the list index existed */
      });
  }
}

export function applyPercentDiscount(subtotal: number, percent: number): number {
  return Math.round(subtotal * (percent / 100) * 100) / 100;
}

export async function validateCouponHandler(event: APIGatewayProxyEventV2) {
  const body = JSON.parse(event.body ?? "{}");
  const parsed = couponValidateSchema.safeParse(body);
  if (!parsed.success) return badRequest(parsed.error.message);

  const result = await validateCouponRecord(parsed.data.code, {
    email: parsed.data.email,
    phone: parsed.data.phone,
  });
  if (!result.valid) return badRequest(result.error ?? "Invalid coupon");

  return ok(result);
}

const COUPON_FEED_BACKFILL_PK = "CONFIG#COUPON_FEED_BACKFILL";
const COUPON_FEED_BACKFILL_SK = "CURSOR";

async function ensureCouponFeedRow(item: Record<string, unknown>): Promise<void> {
  const source = item.source;
  const code = typeof item.code === "string" ? item.code.trim().toUpperCase() : "";
  const createdAt = typeof item.createdAt === "string" ? item.createdAt : "";
  if (
    (source !== "welcome" && source !== "admin" && source !== "abandoned") ||
    !code ||
    !createdAt
  ) {
    return;
  }
  await docClient.send(
    new PutCommand({
      TableName: CONFIG_TABLE,
      Item: couponFeedItem({ ...(item as StoreCoupon), code, createdAt, source }),
      ConditionExpression: "attribute_not_exists(PK)",
    })
  );
}

/**
 * Read a few scan pages and copy any missing coupons onto the list feed.
 * A full config-table scan can exceed the API Gateway limit and then the
 * admin screen shows zero leads even though the spin was saved.
 */
async function scanCouponsBySources(
  sources: Array<"welcome" | "admin" | "abandoned">,
  options: { maxPages: number; maxMs: number; maxFeedWrites: number; cursorSk: string }
): Promise<Record<string, unknown>[]> {
  const values: Record<string, string> = {
    ":prefix": "COUPON#",
    ":sk": "META",
  };
  const sourceChecks = sources.map((source, index) => {
    const key = `:src${index}`;
    values[key] = source;
    return `#src = ${key}`;
  });

  const cursor = await getConfigItem(COUPON_FEED_BACKFILL_PK, options.cursorSk).catch(
    () => undefined
  );
  let startKey =
    cursor?.lastKey && typeof cursor.lastKey === "object"
      ? (cursor.lastKey as Record<string, unknown>)
      : undefined;

  const items: Record<string, unknown>[] = [];
  const started = Date.now();
  let pages = 0;
  let feedWrites = 0;
  let lastKey: Record<string, unknown> | undefined = startKey;

  while (pages < options.maxPages && Date.now() - started < options.maxMs) {
    const result = await docClient.send(
      new ScanCommand({
        TableName: CONFIG_TABLE,
        FilterExpression: `begins_with(PK, :prefix) AND SK = :sk AND (${sourceChecks.join(" OR ")})`,
        ExpressionAttributeNames: { "#src": "source" },
        ExpressionAttributeValues: values,
        ExclusiveStartKey: startKey,
      })
    );
    const pageItems = (result.Items ?? []) as Record<string, unknown>[];
    items.push(...pageItems);
    for (const item of pageItems) {
      if (feedWrites >= options.maxFeedWrites) break;
      feedWrites += 1;
      await ensureCouponFeedRow(item).catch(() => {
        /* already on the feed, or a conditional write lost a race */
      });
    }
    pages += 1;
    lastKey = result.LastEvaluatedKey as Record<string, unknown> | undefined;
    if (!lastKey) break;
    startKey = lastKey;
  }

  await docClient
    .send(
      new PutCommand({
        TableName: CONFIG_TABLE,
        Item: {
          PK: COUPON_FEED_BACKFILL_PK,
          SK: options.cursorSk,
          ...(lastKey ? { lastKey } : {}),
          updatedAt: now(),
          wrapped: !lastKey,
        },
      })
    )
    .catch((err) => {
      console.error("coupon feed backfill cursor failed", err);
    });

  return items;
}

/** Strongly consistent feed read so a coupon written in this request is listed immediately. */
async function queryCouponFeed(source: "welcome" | "admin" | "abandoned") {
  return collectQueryPages(async (startKey) => {
    const result = await docClient.send(
      new QueryCommand({
        TableName: CONFIG_TABLE,
        KeyConditionExpression: "PK = :pk",
        ExpressionAttributeValues: { ":pk": couponKeys.feedPk(source) },
        ExclusiveStartKey: startKey,
        ConsistentRead: true,
        ScanIndexForward: false,
      })
    );
    return {
      items: (result.Items ?? []) as StoreCoupon[],
      lastKey: result.LastEvaluatedKey as Record<string, unknown> | undefined,
    };
  });
}

function sortCouponsNewestFirst<T extends { createdAt: string }>(coupons: T[]): T[] {
  return coupons.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

async function listCouponsForAdmin(
  sources: Array<"welcome" | "admin">
): Promise<StoreCoupon[]> {
  const feeds = await Promise.all(sources.map((source) => queryCouponFeed(source)));
  let scanned: Record<string, unknown>[] = [];
  try {
    scanned = await scanCouponsBySources(sources, {
      maxPages: 8,
      maxMs: 6000,
      maxFeedWrites: 25,
      cursorSk: sources.length === 1 ? `CURSOR#${sources[0]}` : COUPON_FEED_BACKFILL_SK,
    });
  } catch (err) {
    console.error("coupon history scan failed", sources.join(","), err);
  }

  return sortCouponsNewestFirst(
    mergeListedCoupons<StoreCoupon>([...feeds, scanned as StoreCoupon[]])
  );
}

function phoneIncludesCallingCode(phone: string): boolean {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  return trimmed.startsWith("+") || digits.length > 10;
}

function callingCodeFromStoredPhone(phone?: string): string | undefined {
  const trimmed = phone?.trim();
  if (!trimmed || !phoneIncludesCallingCode(trimmed)) return undefined;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length <= 10) return undefined;
  const dial = digits.slice(0, digits.length - 10);
  return dial ? `+${dial}` : undefined;
}

function storedCountryIso(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const iso = value.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(iso) ? iso : undefined;
}

function storedCountryCode(value: unknown, phone?: string): string | undefined {
  if (typeof value === "string" && value.trim()) {
    const trimmed = value.trim();
    const digits = trimmed.replace(/\D/g, "");
    if (!digits) return callingCodeFromStoredPhone(phone);
    return trimmed.startsWith("+") ? `+${digits}` : `+${digits}`;
  }
  return callingCodeFromStoredPhone(phone);
}

/** Fill country fields from the coupon itself. Does not invent a calling code. */
function withStoredLeadDetails(coupon: StoreCoupon): StoreCoupon {
  const countryIso = storedCountryIso(coupon.countryIso);
  const countryCode = storedCountryCode(coupon.countryCode, coupon.phone);
  const country = typeof coupon.country === "string" ? coupon.country.trim() : "";
  return {
    ...coupon,
    ...(countryIso ? { countryIso } : {}),
    ...(countryCode ? { countryCode } : {}),
    ...(country ? { country } : {}),
  };
}

async function callingCodeFromWelcomeIndex(
  localKey: string,
  cache: Map<string, string | undefined>
): Promise<string | undefined> {
  if (cache.has(localKey)) return cache.get(localKey);
  let display: string | undefined;
  try {
    const record = await getWelcomePhoneRecord(localKey);
    const phone = typeof record?.phone === "string" ? record.phone.trim() : "";
    if (phone && phoneIncludesCallingCode(phone) && normalizePhone(phone) === localKey) {
      display = phone;
    }
  } catch (err) {
    console.error("welcome phone index lookup failed", localKey, err);
  }
  cache.set(localKey, display);
  return display;
}

/**
 * Show the stored calling code when the coupon row only kept the local digits.
 * Uses the welcome phone index, not a per-session customer lookup.
 * Does not write the coupon.
 */
async function withLeadCallingCodes(coupons: StoreCoupon[]): Promise<StoreCoupon[]> {
  const missing = [
    ...new Set(
      coupons
        .map((coupon) => coupon.phone?.trim() ?? "")
        .filter((phone) => phone && !phoneIncludesCallingCode(phone))
        .map((phone) => normalizePhone(phone))
        .filter((key): key is string => Boolean(key))
    ),
  ].slice(0, 80);

  const indexCache = new Map<string, string | undefined>();
  const started = Date.now();
  await Promise.all(
    missing.map(async (localKey) => {
      if (Date.now() - started > 4000) return;
      await callingCodeFromWelcomeIndex(localKey, indexCache);
    })
  );

  return coupons.map((coupon) => {
    const stored = coupon.phone?.trim();
    let next = coupon;
    if (stored && !phoneIncludesCallingCode(stored)) {
      const localKey = normalizePhone(stored);
      const fromIndex = localKey ? indexCache.get(localKey) : undefined;
      if (fromIndex) next = { ...coupon, phone: fromIndex };
    }
    return withStoredLeadDetails(next);
  });
}

export async function listWelcomeCoupons(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();
  try {
    const listed = await listCouponsForAdmin(["welcome", "admin"]);
    let coupons = listed;
    try {
      coupons = await withLeadCallingCodes(listed);
    } catch (err) {
      console.error("welcome lead detail lookup failed", err);
      coupons = listed.map(withStoredLeadDetails);
    }
    return ok({ coupons });
  } catch (err) {
    console.error("listWelcomeCoupons failed", err);
    return serverError("Could not load welcome leads");
  }
}

/** Admin: generate coupon bound to email and/or phone (outreach or confirmed sale). */
export async function createAdminAbandonedCoupon(event: APIGatewayProxyEventV2) {
  const auth = requireAdmin(event);
  if (!auth) return unauthorized("Admin access required");

  let body: unknown;
  try {
    body = JSON.parse(event.body ?? "{}");
  } catch {
    return badRequest("Invalid JSON");
  }

  const parsed = createAdminCouponSchema.safeParse(body);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message ?? parsed.error.message;
    return badRequest(msg);
  }

  const email = normalizeEmail(parsed.data.email);
  // Coupon binding uses mobile digits only (country code ignored at validate time).
  const phone = normalizePhone(parsed.data.phone);
  const whatsappPhone =
    parsed.data.whatsappPhone?.trim() ||
    parsed.data.phone?.trim() ||
    undefined;
  const whatsappDigits = whatsappPhone?.replace(/\D/g, "") ?? "";
  const phoneDisplay =
    whatsappDigits.length > (phone?.length ?? 0) ? `+${whatsappDigits}` : phone;
  if (!email && !phone) {
    return badRequest("Enter a customer email or mobile number");
  }

  const discountPercent = parsed.data.discountPercent;
  const confirmedSale =
    parsed.data.confirmedSale === true || isAdminConfirmedSaleDiscount(discountPercent);
  const hours = adminCouponHoursForDiscount(discountPercent);
  const timestamp = now();
  const expiresAt = new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
  const code = generateCode();

  const coupon: StoreCoupon & { PK: string; SK: string } = {
    PK: couponKeys.pk(code),
    SK: couponKeys.sk(),
    code,
    ...(email ? { email } : {}),
    ...(phoneDisplay ? { phone: phoneDisplay } : {}),
    discountPercent,
    expiresAt,
    createdAt: timestamp,
    source: "admin",
    createdBy: auth.email,
    ...(confirmedSale ? { confirmedSale: true } : {}),
  };

  try {
    await docClient.send(
      new TransactWriteCommand({
        TransactItems: [
          {
            Put: {
              TableName: CONFIG_TABLE,
              Item: coupon,
              ConditionExpression: "attribute_not_exists(PK)",
            },
          },
          {
            Put: {
              TableName: CONFIG_TABLE,
              Item: couponFeedItem(coupon),
              ConditionExpression: "attribute_not_exists(SK)",
            },
          },
        ],
      })
    );
  } catch (err) {
    console.error("createAdminAbandonedCoupon put failed:", err);
    return serverError("Could not create coupon — please try again");
  }

  const waMessage = abandonedCouponWhatsAppMessage({
    code,
    discountPercent,
    expiresAt,
    confirmedSale,
  });
  // Prefer Twilio: Meta free-form text is blocked outside the 24h care window
  // for business-initiated coupon messages (email still works independently).
  const whatsapp = whatsappPhone
    ? await sendWhatsAppMessage({
        phone: whatsappPhone,
        message: waMessage,
        prefer: "twilio",
      })
    : {
        ok: false,
        skipped: true as const,
        deepLink: "",
        provider: undefined as string | undefined,
        error: "No phone provided",
      };
  if (whatsappPhone && !whatsapp.ok && !whatsapp.skipped) {
    console.error("createAdminAbandonedCoupon WhatsApp failed", {
      error: whatsapp.error,
      provider: whatsapp.provider,
    });
  }

  const emails = await sendAdminAbandonedCouponEmails({
    customerEmail: email,
    phone: phoneDisplay ?? whatsappPhone,
    code,
    discountPercent,
    expiresAt,
    hours,
    confirmedSale,
    createdByAdminEmail: auth.email,
    whatsappDeepLink: whatsapp.deepLink || undefined,
  });

  return ok({
    coupon: {
      code,
      email,
      phone: phoneDisplay,
      discountPercent,
      expiresAt,
      createdAt: timestamp,
      createdBy: auth.email,
      source: "admin" as const,
      confirmedSale,
    },
    emails: {
      customerOk: emails.customer.ok,
      notifyOk: emails.notify.ok,
      customerError: emails.customer.error,
      notifyError: emails.notify.error,
    },
    whatsapp: {
      sent: whatsapp.ok,
      skipped: Boolean(whatsapp.skipped),
      provider: whatsapp.provider,
      deepLink: whatsapp.deepLink,
      error: whatsapp.error,
      ...("dailyLimit" in whatsapp && whatsapp.dailyLimit ? { dailyLimit: true } : {}),
    },
  });
}

export async function listAdminCoupons(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();
  const coupons = await listCouponsForAdmin(["admin"]);
  return ok({ coupons });
}
