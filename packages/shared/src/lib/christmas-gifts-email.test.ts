import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { previewSesTemplateHtml } from "../schemas/ses-email";
import { buildChristmasGiftsEmailHtml, CHRISTMAS_GIFTS_EMAIL_CONFIG } from "./christmas-gifts-email";

describe("christmas gifts email", () => {
  const html = buildChristmasGiftsEmailHtml();
  const cfg = CHRISTMAS_GIFTS_EMAIL_CONFIG;

  it("uses the Christmas name, subject, and preview text", () => {
    assert.equal(cfg.name, "Christmas Gifts to USA");
    assert.equal(cfg.subject, "Christmas gifts to the USA — flowers, cakes, and hampers");
    assert.match(html, /Flowers, cakes, and gourmet hampers from the Christmas catalog/);
    assert.match(html, /Christmas Day is Friday, December 25/);
  });

  it("links the banner and every Christmas product, with catalog prices", () => {
    assert.match(html, /src="https:\/\/www\.usarakhi\.com\/banners\/banner-christmas-celebrate\.jpg"/);
    assert.match(html, /href="https:\/\/www\.usarakhi\.com\/christmas-gifts-to-usa"/);
    assert.equal(cfg.products.length, 6);
    for (const product of cfg.products) {
      assert.match(html, new RegExp(product.href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
      assert.match(html, new RegExp(product.imageUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
      assert.match(html, new RegExp(product.priceLabel.replace("$", "\\$")));
      assert.match(
        html,
        new RegExp(product.name.replace(/&/g, "&amp;").replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      );
    }
    assert.match(html, /View All Christmas Gifts/);
    assert.doesNotMatch(html, /href=""/);
    assert.doesNotMatch(html, /href="#"/);
    assert.doesNotMatch(html, /free shipping/i);
    assert.doesNotMatch(html, /single-rakhi|rakhi-combo|bhai-dooj|\/diwali/i);
    assert.doesNotMatch(html, /placeholder/i);
  });

  it("previews the unsubscribe link without sending", () => {
    const preview = previewSesTemplateHtml(html);
    assert.match(preview, /https:\/\/www\.usarakhi\.com\/email\/unsubscribe\/preview/);
    assert.doesNotMatch(preview, /\{\{unsubscribe\}\}/);
  });
});
