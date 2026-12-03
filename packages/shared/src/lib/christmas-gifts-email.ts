/**
 * Christmas Gifts to USA — premium marketing email.
 * Table layout and inline CSS for Gmail, Outlook, and Apple Mail.
 * Every product is from the Christmas catalog: name, price, and photo match the product page.
 */

const SITE = "https://www.usarakhi.com";
const CHRISTMAS = `${SITE}/christmas-gifts-to-usa`;
const LOGO = `${SITE}/logo.png`;
const FB = `${SITE}/email-templates/icons/facebook.png`;
const IG = `${SITE}/email-templates/icons/instagram.png`;

const FOREST = "#14352b";
const BURGUNDY = "#7a1e2c";
const GOLD = "#b8923a";
const CREAM = "#fbf7f0";
const PAGE_BG = "#e7efe9";
const INK = "#241c16";
const WHITE = "#ffffff";

export type ChristmasEmailProduct = {
  name: string;
  description: string;
  priceLabel: string;
  imageUrl: string;
  href: string;
  buttonText: string;
};

function productImage(file: string): string {
  return `${SITE}/occasion-products/${file}`;
}

function productHref(slug: string): string {
  return `${SITE}/products/${slug}`;
}

export const CHRISTMAS_GIFTS_EMAIL_CONFIG = {
  templateId: "christmas-gifts-to-usa-2026",
  name: "Christmas Gifts to USA",
  subject: "Christmas gifts to the USA — flowers, cakes, and hampers",
  preheader:
    "Flowers, cakes, and gourmet hampers from the Christmas catalog, delivered inside the United States.",
  logoUrl: LOGO,
  logoHref: SITE,
  logoAlt: "UsaRakhi",
  heroImageUrl: `${SITE}/banners/banner-christmas-celebrate.jpg`,
  heroImageHref: CHRISTMAS,
  heroImageAlt: "Christmas gifts to the USA from UsaRakhi",
  eyebrow: "CHRISTMAS 2026",
  headline: "A Christmas gift they can open in the USA",
  dateLine: "Christmas Day is Friday, December 25",
  intro:
    "Send flowers, a cake, or a gourmet hamper to family and friends in the United States. These are the Christmas catalog gifts, packed in the USA. Standard delivery is about 5 business days.",
  ctaText: "Shop Christmas Gifts",
  ctaHref: CHRISTMAS,
  productsHeading: "From the Christmas catalog",
  products: [
    {
      name: "Festive Flavors Collection",
      description: "Savory and sweet treats in one gourmet collection.",
      priceLabel: "$171.60",
      imageUrl: productImage("TFCC2608.jpg"),
      href: productHref("festive-flavors-collection-tfcc2608"),
      buttonText: "View Product",
    },
    {
      name: "The Ultimate Chocolate Treat",
      description: "A rich assortment of chocolate treats.",
      priceLabel: "$171.58",
      imageUrl: productImage("TFWGC2617.jpg"),
      href: productHref("the-ultimate-chocolate-treat-tfwgc2617"),
      buttonText: "View Product",
    },
    {
      name: "Love Bloom & Chocolate",
      description: "Long-stem red roses, chocolates, and a plush teddy.",
      priceLabel: "$163.31",
      imageUrl: productImage("TFFF2617.png"),
      href: productHref("love-bloom-and-chocolate-tfff2617"),
      buttonText: "View Product",
    },
    {
      name: "Red Velvet Chocolate Cake",
      description: "Red velvet cake with a rich chocolate finish.",
      priceLabel: "$163.35",
      imageUrl: productImage("TFBW26-6.jpg"),
      href: productHref("red-velvet-chocolate-cake-tfbw26-6"),
      buttonText: "View Product",
    },
    {
      name: "Gourmet Bliss Gift Basket",
      description: "Crossridge Peak Chardonnay with sweet and savory treats.",
      priceLabel: "$148.35",
      imageUrl: productImage("TFWGC2619.jpg"),
      href: productHref("gourmet-bliss-gift-basket-tfwgc2619"),
      buttonText: "View Product",
    },
    {
      name: "Regal Petals",
      description: "Red roses with blue iris and purple statice.",
      priceLabel: "$118.78",
      imageUrl: productImage("TFFF2615.jpg"),
      href: productHref("regal-petals-tfff2615"),
      buttonText: "View Product",
    },
  ] satisfies ChristmasEmailProduct[],
  notes: [
    { title: "Packed in the USA", detail: "Domestic delivery to a United States address." },
    { title: "Christmas catalog", detail: "Flowers, cakes, and gourmet hampers only." },
    { title: "Pay in USD or INR", detail: "Same checkout as the rest of UsaRakhi." },
  ],
  message: "Choose a gift from this Christmas collection and send it to someone celebrating in the United States.",
  exploreText: "View All Christmas Gifts",
  exploreHref: CHRISTMAS,
  footerTagline: "Connecting Hearts Across Borders",
  websiteUrl: SITE,
  websiteLabel: "www.usarakhi.com",
  orderEmail: "order@usarakhi.com",
  phoneDisplay: "+91 9266467887",
  phoneHref: "tel:+919266467887",
  facebookUrl: "https://www.facebook.com/usarakhi/",
  facebookIconUrl: FB,
  instagramUrl: "https://www.instagram.com/usarakhi/",
  instagramIconUrl: IG,
  copyrightText: "© 2026 UsaRakhi. All Rights Reserved.",
  unsubscribeLabel: "Unsubscribe",
} as const;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escAttr(value: string): string {
  return escapeHtml(value);
}

function ctaButton(href: string, label: string, fill: string, textColor: string): string {
  const safeHref = escAttr(href);
  const safeLabel = escapeHtml(label);
  return `
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${safeHref}" style="height:48px;v-text-anchor:middle;width:260px;" arcsize="16%" stroke="f" fillcolor="${fill}">
                      <w:anchorlock/>
                      <center style="color:${textColor};font-family:Georgia, 'Times New Roman', serif;font-size:15px;font-weight:bold;">${safeLabel}</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-- -->
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 auto;">
                      <tr>
                        <td align="center" bgcolor="${fill}" style="background-color:${fill};border-radius:8px;">
                          <a href="${safeHref}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:20px;font-weight:bold;color:${textColor};text-decoration:none;border-radius:8px;">
                            ${safeLabel}
                          </a>
                        </td>
                      </tr>
                    </table>
                    <!--<![endif]-->`;
}

function productCard(product: ChristmasEmailProduct): string {
  const href = escAttr(product.href);
  return `
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:separate;background-color:${WHITE};border:1px solid #eadfce;border-radius:14px;">
                      <tr>
                        <td height="3" bgcolor="${GOLD}" style="height:3px;line-height:3px;font-size:0;background-color:${GOLD};border-radius:14px 14px 0 0;">&nbsp;</td>
                      </tr>
                      <tr>
                        <td align="center" bgcolor="${CREAM}" style="padding:10px 10px 0 10px;line-height:0;font-size:0;background-color:${CREAM};">
                          <a href="${href}" target="_blank" style="text-decoration:none;">
                            <img class="card-img fluid" src="${escAttr(product.imageUrl)}" width="248" alt="${escapeHtml(product.name)}" style="display:block;width:100%;max-width:248px;height:auto;border:0;margin:0 auto;border-radius:8px;" />
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td align="center" style="padding:12px 14px 16px 14px;background-color:${WHITE};">
                          <div style="font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:21px;font-weight:bold;color:${FOREST};padding-bottom:6px;">
                            <a href="${href}" target="_blank" style="color:${FOREST};text-decoration:none;">${escapeHtml(product.name)}</a>
                          </div>
                          <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;color:#5c5146;padding-bottom:8px;">${escapeHtml(product.description)}</div>
                          <div style="font-family:Georgia,'Times New Roman',serif;font-size:18px;line-height:22px;font-weight:bold;color:${BURGUNDY};padding-bottom:12px;">${escapeHtml(product.priceLabel)}</div>
                          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 auto;">
                            <tr>
                              <td align="center" bgcolor="${FOREST}" style="background-color:${FOREST};border-radius:8px;">
                                <a href="${href}" target="_blank" style="display:inline-block;padding:9px 16px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:16px;font-weight:bold;letter-spacing:0.4px;color:${WHITE};text-decoration:none;border-radius:8px;">${escapeHtml(product.buttonText)}</a>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>`;
}

function productRow(left: ChristmasEmailProduct, right: ChristmasEmailProduct): string {
  return `
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
                <tr>
                  <td class="stack-col" width="50%" valign="top" style="width:50%;padding:0 7px 14px 0;">
                    ${productCard(left)}
                  </td>
                  <td class="stack-col" width="50%" valign="top" style="width:50%;padding:0 0 14px 7px;">
                    ${productCard(right)}
                  </td>
                </tr>
              </table>`;
}

function notesRow(notes: readonly { title: string; detail: string }[]): string {
  const cells = notes
    .map(
      (note) => `
                  <td class="stack-col" width="33%" valign="top" style="width:33%;padding:0 6px;">
                    <div style="font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:18px;font-weight:bold;color:${GOLD};padding-bottom:4px;">${escapeHtml(note.title)}</div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:17px;color:#e7efe9;">${escapeHtml(note.detail)}</div>
                  </td>`
    )
    .join("");
  return `
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
                <tr>
                  ${cells}
                </tr>
              </table>`;
}

/** Premium Christmas marketing email. Products are Christmas catalog items only. */
export function buildChristmasGiftsEmailHtml(
  cfg: typeof CHRISTMAS_GIFTS_EMAIL_CONFIG = CHRISTMAS_GIFTS_EMAIL_CONFIG
): string {
  const products =
    productRow(cfg.products[0], cfg.products[1]) +
    productRow(cfg.products[2], cfg.products[3]) +
    productRow(cfg.products[4], cfg.products[5]);

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no" />
  <title>${escapeHtml(cfg.name)}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:AllowPNG/>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <style type="text/css">
    table { border-collapse: collapse; }
    td, th, div, p, a, h1, h2, h3, span { font-family: Arial, Helvetica, sans-serif !important; }
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; max-width: 100% !important; }
      .fluid { width: 100% !important; max-width: 100% !important; height: auto !important; }
      .stack-col { display: block !important; width: 100% !important; max-width: 100% !important; padding-left: 0 !important; padding-right: 0 !important; }
      .mobile-pad { padding-left: 16px !important; padding-right: 16px !important; }
      .headline { font-size: 26px !important; line-height: 32px !important; }
      .card-img { width: 100% !important; max-width: 100% !important; height: auto !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:${PAGE_BG};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">
    ${escapeHtml(cfg.preheader)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
  </div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;background-color:${PAGE_BG};">
    <tr>
      <td align="center" style="padding:20px 10px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" class="email-container" style="border-collapse:collapse;width:600px;max-width:600px;background-color:${WHITE};border-radius:18px;overflow:hidden;">
          <tr>
            <td align="center" bgcolor="${FOREST}" style="padding:22px 24px 18px 24px;background-color:${FOREST};">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:${GOLD};font-weight:bold;padding-bottom:12px;">UsaRakhi · USA delivery</div>
              <a href="${escAttr(cfg.logoHref)}" target="_blank" style="text-decoration:none;">
                <img src="${escAttr(cfg.logoUrl)}" width="148" alt="${escAttr(cfg.logoAlt)}" style="display:block;width:148px;max-width:58%;height:auto;border:0;margin:0 auto;background-color:${WHITE};border-radius:10px;padding:8px;" />
              </a>
            </td>
          </tr>
          <tr>
            <td height="4" style="height:4px;line-height:4px;font-size:0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                <tr>
                  <td width="34%" height="4" bgcolor="${BURGUNDY}" style="background-color:${BURGUNDY};font-size:0;line-height:4px;">&nbsp;</td>
                  <td width="33%" height="4" bgcolor="${GOLD}" style="background-color:${GOLD};font-size:0;line-height:4px;">&nbsp;</td>
                  <td width="33%" height="4" bgcolor="${FOREST}" style="background-color:${FOREST};font-size:0;line-height:4px;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:0;line-height:0;font-size:0;">
              <a href="${escAttr(cfg.heroImageHref)}" target="_blank" style="text-decoration:none;">
                <img class="fluid" src="${escAttr(cfg.heroImageUrl)}" width="600" alt="${escAttr(cfg.heroImageAlt)}" style="display:block;width:100%;max-width:600px;height:auto;border:0;" />
              </a>
            </td>
          </tr>
          <tr>
            <td class="mobile-pad" align="center" style="padding:28px 36px 8px 36px;background-color:${CREAM};">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2.2px;text-transform:uppercase;color:${BURGUNDY};font-weight:bold;padding-bottom:10px;">
                ${escapeHtml(cfg.eyebrow)}
              </div>
              <div class="headline" style="font-family:Georgia,'Times New Roman',serif;font-size:32px;line-height:38px;font-weight:bold;color:${FOREST};padding-bottom:8px;">
                ${escapeHtml(cfg.headline)}
              </div>
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:22px;color:${GOLD};font-weight:bold;padding-bottom:12px;">
                ${escapeHtml(cfg.dateLine)}
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:23px;color:${INK};padding-bottom:18px;">
                ${escapeHtml(cfg.intro)}
              </div>
              ${ctaButton(cfg.ctaHref, cfg.ctaText, BURGUNDY, WHITE)}
            </td>
          </tr>
          <tr>
            <td style="padding:0;background-color:${CREAM};height:18px;line-height:18px;font-size:0;">&nbsp;</td>
          </tr>
          <tr>
            <td class="mobile-pad" style="padding:26px 22px 6px 22px;background-color:${WHITE};">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:22px;line-height:28px;font-weight:bold;color:${FOREST};text-align:center;padding-bottom:4px;">
                ${escapeHtml(cfg.productsHeading)}
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;color:#6b5e52;text-align:center;padding-bottom:16px;">
                Six gifts from the Christmas page. Prices match the website.
              </div>
              ${products}
            </td>
          </tr>
          <tr>
            <td class="mobile-pad" style="padding:8px 18px 22px 18px;background-color:${FOREST};">
              ${notesRow(cfg.notes)}
            </td>
          </tr>
          <tr>
            <td class="mobile-pad" align="center" style="padding:22px 32px 28px 32px;background-color:${WHITE};">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:18px;line-height:26px;color:${INK};padding-bottom:16px;">
                ${escapeHtml(cfg.message)}
              </div>
              ${ctaButton(cfg.exploreHref, cfg.exploreText, GOLD, FOREST)}
            </td>
          </tr>
          <tr>
            <td class="mobile-pad" style="padding:26px 22px 28px 22px;background-color:${FOREST};text-align:center;">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:20px;color:${GOLD};padding-bottom:12px;">
                ${escapeHtml(cfg.footerTagline)}
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;color:#d7e4dc;padding-bottom:4px;">
                <a href="${escAttr(cfg.websiteUrl)}" target="_blank" style="color:${GOLD};text-decoration:underline;">${escapeHtml(cfg.websiteLabel)}</a>
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;color:#d7e4dc;padding-bottom:4px;">
                <a href="mailto:${escAttr(cfg.orderEmail)}" style="color:${GOLD};text-decoration:underline;">${escapeHtml(cfg.orderEmail)}</a>
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;color:#d7e4dc;padding-bottom:14px;">
                <a href="${escAttr(cfg.phoneHref)}" style="color:${GOLD};text-decoration:underline;">${escapeHtml(cfg.phoneDisplay)}</a>
              </div>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 auto 14px auto;">
                <tr>
                  <td style="padding:0 8px;">
                    <a href="${escAttr(cfg.facebookUrl)}" target="_blank" style="text-decoration:none;">
                      <img src="${escAttr(cfg.facebookIconUrl)}" width="32" height="32" alt="Facebook" style="display:block;border:0;width:32px;height:32px;" />
                    </a>
                  </td>
                  <td style="padding:0 8px;">
                    <a href="${escAttr(cfg.instagramUrl)}" target="_blank" style="text-decoration:none;">
                      <img src="${escAttr(cfg.instagramIconUrl)}" width="32" height="32" alt="Instagram" style="display:block;border:0;width:32px;height:32px;" />
                    </a>
                  </td>
                </tr>
              </table>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#9bb0a6;padding-bottom:8px;">
                ${escapeHtml(cfg.copyrightText)}
              </div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;">
                <a href="{{unsubscribe}}" target="_blank" style="color:${GOLD};text-decoration:underline;">${escapeHtml(cfg.unsubscribeLabel)}</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
