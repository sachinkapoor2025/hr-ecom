import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EARLY_BIRD_DISCOUNT_PERCENT,
  EARLY_BIRD_ENDS_DATE,
  isEarlyBirdPromoActive,
  isValidScheduleDeliveryDate,
  preferredDeliveryDateToIso,
  scheduleDeliveryMaxDate,
  scheduleDeliveryMinDate,
} from "./early-bird";

describe("early bird promo", () => {
  it("is 15% off through Aug 10 2026", () => {
    assert.equal(EARLY_BIRD_DISCOUNT_PERCENT, 15);
    assert.equal(EARLY_BIRD_ENDS_DATE, "2026-08-10");
    assert.equal(isEarlyBirdPromoActive(new Date("2026-08-10T12:00:00-04:00")), true);
    assert.equal(isEarlyBirdPromoActive(new Date("2026-08-11T12:00:00-04:00")), false);
  });

  it("accepts scheduled delivery from today through the next 90 days", () => {
    const now = new Date("2026-12-07T16:00:00.000Z");
    assert.equal(scheduleDeliveryMinDate(now), "2026-12-07");
    assert.equal(scheduleDeliveryMaxDate(now), "2027-03-07");
    assert.equal(isValidScheduleDeliveryDate("2026-12-14", now), true);
    assert.equal(isValidScheduleDeliveryDate("2026-08-28", now), false);
    assert.equal(isValidScheduleDeliveryDate("2027-03-08", now), false);
    assert.equal(preferredDeliveryDateToIso("2026-12-14"), "2026-12-14T16:00:00.000Z");
  });
});
