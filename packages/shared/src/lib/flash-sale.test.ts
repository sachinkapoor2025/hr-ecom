import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { FLASH_COMBO_SALE_SLUG, couponEligibleSubtotal } from "./flash-sale";

describe("coupon eligible subtotal", () => {
  it("includes flash-sale and coupon-excluded gifts", () => {
    const total = couponEligibleSubtotal([
      { price: 20, quantity: 1, productSlug: FLASH_COMBO_SALE_SLUG, couponExcluded: true },
      { price: 40, quantity: 1, couponExcluded: true },
    ]);
    assert.equal(total, 60);
  });
});
