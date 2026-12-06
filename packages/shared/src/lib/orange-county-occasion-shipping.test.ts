import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { quoteAddressShipmentShipping } from "./free-shipping";
import {
  checkoutShippingOptionsForCart,
  resolveCheckoutShippingCharge,
} from "./expedited-shipping";
import {
  orangeCountyOccasionFlatShippingUsd,
  orangeCountyOccasionShippingLabel,
} from "./orange-county-occasion-shipping";

describe("orange county occasion shipping", () => {
  it("charges $5 per flower and the hamper rate, and leaves Rakhi hampers free", () => {
    const { totalCharge } = quoteAddressShipmentShipping({
      items: [
        { price: 100, quantity: 2, vendorSlug: "orange-county", sku: "TFFF2601" },
        { price: 171.6, quantity: 1, vendorSlug: "orange-county", sku: "TFCC2608" },
        { price: 40, quantity: 1, vendorSlug: "orange-county", productSlug: "designer-rakhi-hamper" },
      ],
      currency: "USD",
      usdInrRate: 96,
    });
    assert.equal(totalCharge, 25.84);
    assert.equal(
      orangeCountyOccasionFlatShippingUsd([
        { sku: "TFWGC2616", quantity: 1 },
        { productSlug: "happy-candy-box-tfwgc2616", quantity: 1 },
      ]),
      0
    );
  });

  it("labels shipping from the workbook", () => {
    assert.equal(orangeCountyOccasionShippingLabel({ sku: "TFFF2601" }), "Shipping $5");
    assert.equal(orangeCountyOccasionShippingLabel({ sku: "TFCC2608" }), "Shipping $15.84");
    assert.equal(orangeCountyOccasionShippingLabel({ sku: "TFWGC2616" }), "Shipping Free");
    assert.match(orangeCountyOccasionShippingLabel({ sku: "TFBW26-2" }) ?? "", /next business day \$22\.99/);
    assert.equal(orangeCountyOccasionShippingLabel({ sku: "TFPRD00312" }), null);
  });

  it("offers cake methods without Saturday 2nd Day and adds the method per cake", () => {
    const options = checkoutShippingOptionsForCart([{ sku: "TFBW26-2", quantity: 2 }]);
    assert.deepEqual(
      options.map((option) => option.id),
      ["cake_next_day", "cake_second_day", "cake_saturday_next_day"]
    );
    assert.equal(
      resolveCheckoutShippingCharge({
        optionId: "cake_next_day",
        standardCharge: 5,
        currency: "USD",
        usdInrRate: 96,
        cakeQuantity: 2,
      }),
      50.98
    );
  });
});
