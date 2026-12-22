process.env.USE_MEMORY_DB = "true";
process.env.ENVIRONMENT = "local";
process.env.DEV_AUTH_ENABLED = "true";

import assert from "node:assert/strict";
import { describe, it, before } from "node:test";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import type { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from "aws-lambda";
import { couponKeys } from "@hr-ecom/shared";

type OrdersMod = typeof import("./orders");
type CouponsMod = typeof import("./coupons");
type DbMod = typeof import("../lib/db");

let orders: OrdersMod;
let coupons: CouponsMod;
let db: DbMod;

before(async () => {
  orders = await import("./orders");
  coupons = await import("./coupons");
  db = await import("../lib/db");
});

function event(opts: {
  method?: string;
  path?: string;
  body?: unknown;
  admin?: boolean;
}): APIGatewayProxyEventV2 {
  const path = opts.path ?? "/leads";
  return {
    version: "2.0",
    routeKey: "$default",
    rawPath: path,
    rawQueryString: "",
    headers: opts.admin ? { authorization: "Bearer dev:owner@usarakhi.com:admin" } : {},
    requestContext: {
      accountId: "local",
      apiId: "local",
      domainName: "localhost",
      domainPrefix: "local",
      http: {
        method: opts.method ?? "POST",
        path,
        protocol: "HTTP/1.1",
        sourceIp: "127.0.0.1",
        userAgent: "test",
      },
      requestId: "test",
      routeKey: "$default",
      stage: "$default",
      time: "",
      timeEpoch: Date.now(),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    isBase64Encoded: false,
  };
}

function parse(res: APIGatewayProxyResultV2 | string) {
  const payload = typeof res === "string" ? res : (res.body ?? "{}");
  return { status: typeof res === "string" ? 200 : res.statusCode, body: JSON.parse(payload) };
}

describe("welcome leads save and admin list", () => {
  it("keeps an existing coupon and lists a newly submitted spin lead with contact details", async () => {
    const existingCreatedAt = "2026-12-01T12:00:00.000Z";
    await db.docClient.send(
      new PutCommand({
        TableName: db.CONFIG_TABLE,
        Item: {
          PK: couponKeys.pk("GIFT-OLD001"),
          SK: couponKeys.sk(),
          code: "GIFT-OLD001",
          name: "Existing Lead",
          email: "existing.lead@example.com",
          phone: "+919811122233",
          discountPercent: 10,
          expiresAt: "2026-12-01T13:00:00.000Z",
          createdAt: existingCreatedAt,
          source: "welcome",
        },
      })
    );

    const created = parse(
      await orders.captureLead(
        event({
          body: {
            sessionId: "welcome-lead-test-session",
            name: "Priya Shah",
            email: "priya.shah.welcome@example.com",
            phone: "+919876501234",
            page: "/",
            source: "newsletter",
            metadata: {
              offer: "discount_of_the_day",
              trigger: "daily_deal_wheel",
              discountPercent: "10",
              countryIso: "IN",
            },
          },
        })
      )
    );

    assert.equal(created.status, 201);
    assert.equal(typeof created.body.coupon?.code, "string");
    const newCode = String(created.body.coupon.code).toUpperCase();

    const listed = parse(
      await coupons.listWelcomeCoupons(
        event({ method: "GET", path: "/admin/welcome-coupons", admin: true })
      )
    );
    assert.equal(listed.status, 200);
    const rows = listed.body.coupons as Array<Record<string, unknown>>;
    const existing = rows.find((row) => row.code === "GIFT-OLD001");
    const fresh = rows.find((row) => row.code === newCode);

    assert.ok(existing, "existing lead should still be listed");
    assert.equal(existing?.name, "Existing Lead");
    assert.equal(existing?.email, "existing.lead@example.com");
    assert.equal(existing?.phone, "+919811122233");

    assert.ok(fresh, "new spin lead should appear in Welcome Leads");
    assert.equal(fresh?.name, "Priya Shah");
    assert.equal(fresh?.email, "priya.shah.welcome@example.com");
    assert.equal(fresh?.phone, "+919876501234");
    assert.equal(fresh?.countryIso, "IN");
    assert.equal(fresh?.countryCode, "+91");
    assert.equal(typeof fresh?.createdAt, "string");

    const again = parse(
      await orders.captureLead(
        event({
          body: {
            sessionId: "welcome-lead-test-session-2",
            name: "Priya Shah",
            email: "priya.shah.welcome@example.com",
            phone: "+919876501234",
            page: "/",
            source: "newsletter",
            metadata: {
              offer: "discount_of_the_day",
              trigger: "daily_deal_wheel",
              discountPercent: "10",
              countryIso: "IN",
            },
          },
        })
      )
    );
    assert.equal(again.status, 201);
    assert.equal(String(again.body.coupon?.code).toUpperCase(), newCode);

    const relisted = parse(
      await coupons.listWelcomeCoupons(
        event({ method: "GET", path: "/admin/welcome-coupons", admin: true })
      )
    );
    const codes = (relisted.body.coupons as Array<{ code: string }>).map((row) => row.code);
    assert.equal(codes.filter((code) => code === newCode).length, 1);
    assert.equal(codes.filter((code) => code === "GIFT-OLD001").length, 1);
  });
});
