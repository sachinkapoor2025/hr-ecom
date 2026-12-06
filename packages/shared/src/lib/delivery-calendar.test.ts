import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  earliestDeliveryYmd,
  isAcceptedPreferredDeliveryDate,
  isSelectableDeliveryDate,
} from "./delivery-calendar";

const SUNDAY = new Date("2026-12-06T16:00:00.000Z");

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
});
