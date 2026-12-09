import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { razorpayPaymentSignature, razorpaySignaturesMatch } from "./razorpay-signature";

describe("razorpay signature verification", () => {
  it("accepts the HMAC of order id and payment id", () => {
    const secret = "test_secret";
    const signature = razorpayPaymentSignature(secret, "order_123", "pay_456");
    assert.equal(razorpaySignaturesMatch(signature, signature), true);
  });

  it("rejects a missing, shortened, or different signature", () => {
    const secret = "test_secret";
    const signature = razorpayPaymentSignature(secret, "order_123", "pay_456");
    assert.equal(razorpaySignaturesMatch(signature, ""), false);
    assert.equal(razorpaySignaturesMatch(signature, signature.slice(0, 10)), false);
    assert.equal(
      razorpaySignaturesMatch(signature, razorpayPaymentSignature("other", "order_123", "pay_456")),
      false
    );
  });
});
