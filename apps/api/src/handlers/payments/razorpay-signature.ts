import crypto from "crypto";

/** HMAC the checkout must send. The key secret never leaves the server. */
export function razorpayPaymentSignature(
  keySecret: string,
  razorpayOrderId: string,
  razorpayPaymentId: string
): string {
  return crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");
}

export function razorpaySignaturesMatch(expected: string, provided: string): boolean {
  const left = Buffer.from(expected);
  const right = Buffer.from(provided);
  if (left.length === 0 || left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}
