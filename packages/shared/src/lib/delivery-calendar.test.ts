import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  datedDeliveryShippingUsd,
  deliveryDateShippingTier,
  deliveryDateShippingUsd,
  deliveryTierEarliestDates,
  earliestDeliveryYmd,
  isAcceptedPreferredDeliveryDate,
  isSelectableDeliveryDate,
  preferredDeliveryDateError,
} from "./delivery-calendar";

const SUNDAY = new Date("2026-12-06T16:00:00.000Z");
const MONDAY = new Date("2026-12-07T16:00:00.000Z");
const FRIDAY = new Date("2026-12-11T16:00:00.000Z");

describe("delivery calendar", () => {
  it("starts standard delivery five business days out and skips the weekend", () => {
    assert.equal(earliestDeliveryYmd("standard", SUNDAY), "2026-12-11");
    assert.equal(isSelectableDeliveryDate("2026-12-11", "standard", SUNDAY), true);
    assert.equal(isSelectableDeliveryDate("2026-12-10", "standard", SUNDAY), false);
    assert.equal(isSelectableDeliveryDate("2026-12-12", "standard", SUNDAY), false);
    assert.equal(isSelectableDeliveryDate("2026-12-25", "standard", SUNDAY), false);
  });

  it("lets a cake use the next business day or the next Saturday", () => {
    assert.equal(earliestDeliveryYmd("cake_next_day", SUNDAY), "2026-12-07");
    assert.equal(earliestDeliveryYmd("cake_saturday_next_day", SUNDAY), "2026-12-12");
    assert.equal(isSelectableDeliveryDate("2026-12-12", "cake_saturday_next_day", SUNDAY), true);
    assert.equal(isSelectableDeliveryDate("2026-12-14", "cake_saturday_next_day", SUNDAY), false);
    assert.equal(isAcceptedPreferredDeliveryDate("2026-12-12", SUNDAY), true);
  });

  it("prices the first open day, the next two days, and day five", () => {
    assert.equal(earliestDeliveryYmd("next_day", SUNDAY), "2026-12-07");
    assert.equal(earliestDeliveryYmd("within_3_days", SUNDAY), "2026-12-08");
    assert.equal(earliestDeliveryYmd("within_5_days", SUNDAY), "2026-12-10");
    assert.equal(deliveryDateShippingTier("2026-12-07", SUNDAY), "next_day");
    assert.equal(deliveryDateShippingTier("2026-12-09", SUNDAY), "within_3_days");
    assert.equal(deliveryDateShippingTier("2026-12-11", SUNDAY), "within_5_days");
    assert.equal(deliveryDateShippingTier("2026-12-14", SUNDAY), "later");
    assert.equal(isAcceptedPreferredDeliveryDate("2026-12-14", SUNDAY), false);
    assert.equal(datedDeliveryShippingUsd([{ quantity: 1, preferredDeliveryDate: "2026-12-14" }], SUNDAY), null);
    assert.equal(deliveryDateShippingUsd("next_day"), 18);
    assert.equal(deliveryDateShippingUsd("within_3_days"), 16);
    assert.equal(deliveryDateShippingUsd("within_5_days"), 0);
    assert.equal(datedDeliveryShippingUsd([{ quantity: 2, preferredDeliveryDate: "2026-12-07" }], SUNDAY), 36);
  });

  it("accepts next-day, 3-day, and 5-day dates from the current day and rejects 28 August 2026", () => {
    assert.equal(deliveryDateShippingTier("2026-12-08", MONDAY), "next_day");
    assert.equal(deliveryDateShippingTier("2026-12-09", MONDAY), "within_3_days");
    assert.equal(deliveryDateShippingTier("2026-12-10", MONDAY), "within_3_days");
    assert.equal(deliveryDateShippingTier("2026-12-11", MONDAY), "within_5_days");
    assert.equal(preferredDeliveryDateError("2026-12-08", MONDAY), null);
    assert.equal(preferredDeliveryDateError("2026-12-09", MONDAY), null);
    assert.equal(preferredDeliveryDateError("2026-12-11", MONDAY), null);
    assert.equal(datedDeliveryShippingUsd([{ quantity: 1, preferredDeliveryDate: "2026-12-08" }], MONDAY), 18);
    assert.equal(datedDeliveryShippingUsd([{ quantity: 1, preferredDeliveryDate: "2026-12-09" }], MONDAY), 16);
    assert.equal(datedDeliveryShippingUsd([{ quantity: 1, preferredDeliveryDate: "2026-12-11" }], MONDAY), 0);
    assert.equal(isAcceptedPreferredDeliveryDate("2026-08-28", MONDAY), false);
    assert.match(preferredDeliveryDateError("2026-08-28", MONDAY) ?? "", /today onward/);
    for (const row of deliveryTierEarliestDates(MONDAY)) {
      if (row.tier === "later") continue;
      assert.notEqual(row.earliest, "2026-08-28");
      assert.equal(preferredDeliveryDateError(row.earliest, MONDAY), null);
    }
    assert.equal(earliestDeliveryYmd("next_day", FRIDAY), "2026-12-14");
    assert.equal(deliveryDateShippingTier("2026-12-14", FRIDAY), "next_day");
    assert.equal(deliveryDateShippingUsd(deliveryDateShippingTier("2026-12-14", FRIDAY)) * 2, 36);
    assert.equal(preferredDeliveryDateError("2026-12-14", FRIDAY), null);
    assert.equal(preferredDeliveryDateError("2026-12-13", FRIDAY), "No delivery on Saturday or Sunday");
    assert.equal(preferredDeliveryDateError("2026-12-19", MONDAY), "No delivery on Saturday or Sunday");
    assert.equal(preferredDeliveryDateError("2026-12-25", MONDAY), "No delivery on this U.S. holiday");
  });
});
