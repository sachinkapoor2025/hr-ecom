import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatCouponExpiryLabel } from "./coupon";

describe("formatCouponExpiryLabel", () => {
  it("formats an Eastern Time date and time without throwing", () => {
    const label = formatCouponExpiryLabel("2026-12-21T15:50:00.000Z");
    assert.match(label, /Dec/);
    assert.match(label, /2026/);
    assert.match(label, /10:50/);
    assert.match(label, /E[SD]T/);
  });
});
