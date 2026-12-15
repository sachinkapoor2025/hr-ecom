/**
 * Copy flower-cake combo products from blossompot.com into the UsaRakhi BlossomPot catalog.
 *
 *   node scripts/sync-blossompot-combos.mjs
 *
 * Source page: https://www.blossompot.com/flower-cake-combos-to-usa
 * Also reads https://www.blossompot.com/llms-full.txt for prices and packing lists.
 * Combined photos stay at /occasion-products/TFFC*.jpeg (already in the web app).
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const OUT = [
  "scripts/data/blossompot-products.json",
  "apps/api/src/data/blossompot-products.json",
  "apps/web/src/data/blossompot-products.json",
];

const LIST_URL = "https://www.blossompot.com/flower-cake-combos-to-usa";
const LLMS_URL = "https://www.blossompot.com/llms-full.txt";

/** Older FNP gift rows that are still live on BlossomPot (not the TFFC flower-cake set). */
const KEEP_REAL_GIFT_COMBO_SLUGS = new Set([
  "chocolate-cake-and-red-roses",
  "mixed-flowers-bunch-and-chocolate-cake",
  "mixed-roses-bouquet-n-wine-with-chocolate-cake",
  "new-york-cheesecake-and-mixed-flowers",
  "ny-cheesecake-and-red-roses",
  "red-velvet-cake-with-roses-gift",
  "salted-caramel-cake-with-vibrant-roses-gift",
]);

/** Previous UsaRakhi OC slugs → BlossomPot website slugs (for redirects). */
export const LEGACY_COMBO_SLUG_REDIRECTS = [
  ["pink-and-purple-elegance-with-red-velvet-chocolate-cake-tffc2601", "pink-purple-elegance-with-red-velvet-chocolate-cake"],
  ["pink-and-purple-elegance-with-tiramisu-classico-cake-tffc2602", "pink-purple-elegance-with-tiramisu-classico-cake"],
  ["pink-and-purple-elegance-with-triple-chocolate-enrobed-brownie-cake-tffc2603", "pink-purple-elegance-with-triple-chocolate-enrobed-brownie-cake"],
  ["color-splash-bouquet-with-red-velvet-chocolate-cake-tffc2604", "color-splash-bouquet-with-red-velvet-chocolate-cake"],
  ["color-splash-bouquet-with-tiramisu-classico-cake-tffc2605", "color-splash-bouquet-with-tiramisu-classico-cake"],
  ["color-splash-bouquet-with-triple-chocolate-enrobed-brownie-cake-tffc2606", "color-splash-bouquet-with-triple-chocolate-enrobed-brownie-cake"],
  ["sunset-harvest-bouquet-with-red-velvet-chocolate-cake-tffc2607", "sunset-harvest-bouquet-with-red-velvet-chocolate-cake"],
  ["sunset-harvest-bouquet-with-tiramisu-classico-cake-tffc2608", "sunset-harvest-bouquet-with-tiramisu-classico-cake"],
  ["sunset-harvest-bouquet-with-triple-chocolate-enrobed-brownie-cake-tffc2609", "sunset-harvest-bouquet-with-triple-chocolate-enrobed-brownie-cake"],
  ["golden-sunset-blooms-with-cookies-and-cream-cheesecake-tffc2610", "golden-sunset-blooms-with-cookies-and-cream-cheesecake"],
  ["golden-sunset-blooms-with-new-york-cheesecake-tffc2611", "golden-sunset-blooms-with-new-york-cheesecake"],
  ["bright-smile-bouquet-with-cookies-and-cream-cheesecake-tffc2612", "bright-smile-bouquet-with-cookies-and-cream-cheesecake"],
  ["bright-smile-bouquet-with-new-york-cheesecake-tffc2613", "bright-smile-bouquet-with-new-york-cheesecake"],
  ["love-bloom-and-chocolate-with-cookies-and-cream-cheesecake-tffc2614", "love-bloom-chocolate-with-cookies-and-cream-cheesecake"],
  ["love-bloom-and-chocolate-with-new-york-cheesecake-tffc2615", "love-bloom-chocolate-with-new-york-cheesecake"],
];

async function fetchText(url) {
  let lastError;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: "follow",
        headers: { "User-Agent": "UsaRakhiCatalogBot/1.0" },
      });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.text();
    } catch (error) {
      lastError = error;
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  throw lastError;
}

function parseLlmsCombos(text) {
  const combos = [];
  const re =
    /- \*\*(.+?)\*\* \| USD ([0-9.]+) \| flower-cake-combos \| (https:\/\/www\.blossompot\.com\/products\/([a-z0-9-]+))\n\s+(.+?) \| Tags: ([^\n]+)/g;
  for (const match of text.matchAll(re)) {
    combos.push({
      name: match[1],
      price: Number(match[2]),
      url: match[3],
      slug: match[4],
      includesText: match[5],
      tags: match[6],
    });
  }
  return combos;
}

function htmlToPlainDescription(name, price, htmlDescription) {
  const plain = String(htmlDescription || "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return [
    `${name} pairs a bouquet and a cake for one United States delivery address.`,
    "",
    "The bouquet and the cake are packed in the United States and shipped as a domestic parcel.",
    "",
    plain,
    "",
    `The combo price is $${Number(price).toFixed(2)}. Add a gift message at checkout. Pay in USD or INR.`,
  ]
    .filter((line, index, arr) => !(line === "" && arr[index - 1] === ""))
    .join("\n");
}

function richDescriptionFromPage(html) {
  const match = html.match(
    /<article class="product-html-description[^"]*">([\s\S]*?)<\/article>/i
  );
  return match ? match[1].trim() : null;
}

async function productFromPage(combo) {
  const html = await fetchText(combo.url);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => {
    try {
      return JSON.parse(m[1]);
    } catch {
      return null;
    }
  });
  const product = blocks.find((block) => block && block["@type"] === "Product");
  if (!product?.name || !product.offers) {
    throw new Error(`No Product schema for ${combo.slug}`);
  }
  const offer = Array.isArray(product.offers) ? product.offers[0] : product.offers;
  const price = Number(offer?.price ?? combo.price);
  const sku = String(product.sku || "").trim();
  if (!sku.startsWith("TFFC")) throw new Error(`Unexpected sku ${sku} for ${combo.slug}`);
  const localImage = `/occasion-products/${sku}.jpeg`;
  const imagePath = join(root, "apps/web/public", localImage.replace(/^\//, ""));
  if (!existsSync(imagePath)) {
    throw new Error(`Missing combined photo ${localImage}`);
  }
  const richHtml = richDescriptionFromPage(html);
  if (!richHtml) throw new Error(`Missing packing-list HTML for ${combo.slug}`);
  const description = htmlToPlainDescription(product.name, price, richHtml);
  return {
    name: String(product.name).trim(),
    slug: combo.slug,
    description,
    price,
    currency: "USD",
    categorySlug: "gift-combos",
    images: [localImage],
    sku,
    inventory: 500,
    tags: ["blossompot", "gift-combo", "flower-cake-combo", "fixed-price", "tf-usa"],
    seoTitle: `${product.name} | Send to USA | UsaRakhi`,
    seoDescription: description.slice(0, 160),
    published: true,
    couponExcluded: true,
    weightOz: 72,
    lengthIn: 12,
    widthIn: 10,
    heightIn: 6,
    sourceUrl: combo.url,
  };
}

/** Carry vendor cost from a previous catalog row when the SKU already existed. */
function withPriorVendorFields(row, priorBySku) {
  const prior = priorBySku.get(row.sku);
  if (!prior) return row;
  return {
    ...row,
    vendorSlug: prior.vendorSlug ?? row.vendorSlug,
    vendorCost: prior.vendorCost ?? row.vendorCost,
  };
}

const listHtml = await fetchText(LIST_URL);
const listSlugs = new Set([...listHtml.matchAll(/\/products\/([a-z0-9-]+)/g)].map((m) => m[1]));
const llms = await fetchText(LLMS_URL);
const fromLlms = parseLlmsCombos(llms).filter((combo) => listSlugs.has(combo.slug) || listSlugs.size === 0);
if (fromLlms.length === 0) throw new Error("No flower-cake-combos found on BlossomPot");

console.log(`BlossomPot flower-cake-combos: ${fromLlms.length}`);
const copied = [];
for (const combo of fromLlms) {
  const row = await productFromPage(combo);
  copied.push(row);
  console.log(`• ${row.sku} $${row.price} ${row.slug}`);
}

const priorCatalog = JSON.parse(readFileSync(join(root, OUT[0]), "utf8"));
const priorBySku = new Map(
  (priorCatalog.products ?? [])
    .filter((p) => p.sku)
    .map((p) => [p.sku, p])
);
const withVendor = copied.map((row) => withPriorVendorFields(row, priorBySku));
const liveSkus = new Set(withVendor.map((row) => row.sku));
const liveSlugs = new Set(withVendor.map((row) => row.slug));

for (const relative of OUT) {
  const path = join(root, relative);
  const catalog = JSON.parse(readFileSync(path, "utf8"));
  const kept = (catalog.products ?? []).filter((product) => {
    if (liveSkus.has(product.sku) || liveSlugs.has(product.slug)) return false;
    if (product.categorySlug !== "gift-combos") return true;
    if (KEEP_REAL_GIFT_COMBO_SLUGS.has(product.slug)) return true;
    const desc = String(product.description ?? "");
    if (
      desc.includes("This combo pairs") ||
      desc.includes("This combo includes") ||
      desc.includes("The combo price is the sum")
    ) {
      return false;
    }
    if (["flower-and-cake-combo", "cake-and-hamper-combo", "flower-and-hamper-combo"].includes(product.slug)) {
      return false;
    }
    // Drop leftover synthetic BP matrix rows under gift-combos.
    if (String(product.sku ?? "").startsWith("BP-") && !KEEP_REAL_GIFT_COMBO_SLUGS.has(product.slug)) {
      return false;
    }
    return true;
  });
  catalog.source = "https://www.blossompot.com";
  catalog.generatedAt = new Date().toISOString();
  catalog.products = [...kept, ...withVendor];
  writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
}

console.log(
  JSON.stringify(
    {
      combos: withVendor.length,
      slugs: withVendor.map((row) => row.slug),
      legacyRedirects: LEGACY_COMBO_SLUG_REDIRECTS.length,
    },
    null,
    2
  )
);
