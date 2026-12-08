import assert from "node:assert/strict";
import test from "node:test";
import {
  GIFT_MESSAGE_PRESETS,
  checkoutShippingAddressSchema,
  inferGiftMessageOccasion,
} from "./order";

const address = {
  name: "Asha",
  line1: "1 Main St",
  city: "San Jose",
  state: "CA",
  postalCode: "95112",
  country: "US",
  phone: "+14085550100",
  email: "asha@example.com",
  senderName: "Divit",
};

test("checkout stores one selected gift message", () => {
  const parsed = checkoutShippingAddressSchema.parse({
    ...address,
    giftMessageOccasion: "valentines",
    senderMessage: GIFT_MESSAGE_PRESETS.valentines,
  });
  assert.equal(parsed.giftMessageOccasion, "valentines");
  assert.equal(parsed.senderMessage, GIFT_MESSAGE_PRESETS.valentines);
  assert.equal(parsed.senderMessage.includes("Merry Christmas"), false);
  assert.equal(parsed.senderMessage.includes("Happy New Year"), false);
});

test("a custom note is not treated as a preset", () => {
  assert.equal(inferGiftMessageOccasion(GIFT_MESSAGE_PRESETS["new-year"]), "new-year");
  assert.equal(inferGiftMessageOccasion("With love from the whole family"), "custom");
  assert.equal(inferGiftMessageOccasion(""), "custom");
});

test("checkout accepts an order with no gift message", () => {
  const parsed = checkoutShippingAddressSchema.parse(address);
  assert.equal(parsed.senderMessage, undefined);
  const blank = checkoutShippingAddressSchema.parse({ ...address, senderMessage: "   " });
  assert.equal(blank.senderMessage, undefined);
});
