/**
 * Build the Orange County occasion catalog from the extracted Excel rows.
 * Source: scripts/tmp-tf-extract.json (from TF_Bouquet_Gourmet_Hamper_Cakes_with_Descriptions.xlsx).
 * Writes the same JSON for the importer, the storefront, and the API bundle.
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";

const root = process.cwd();
const extract = JSON.parse(readFileSync(join(root, "scripts/tmp-tf-extract.json"), "utf8"));

function clean(value) {
  return String(value ?? "")
    .replace(/&amp;/g, "&")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function oneLine(value) {
  return clean(value).replace(/\s+/g, " ");
}

function money(value) {
  const n = Number(String(value ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.round(n * 100) / 100;
}

function shippingUsd(value) {
  const raw = clean(value);
  if (/free/i.test(raw)) return 0;
  const dollar = raw.match(/\$\s*(\d+(?:\.\d+)?)/);
  const match = dollar ?? raw.match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  return Math.round(Number(match[1]) * 100) / 100;
}

function slugify(name, sku) {
  const base = oneLine(name)
    .normalize("NFKD")
    .replace(/&/g, " and ")
    .replace(/[^a-zA-Z0-9\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
  return `${base}-${sku.toLowerCase()}`;
}

function headerIndex(rows) {
  const header = rows.find((row) => row.some((cell) => clean(cell) === "SKU"));
  if (!header) throw new Error("SKU header not found");
  const index = {};
  header.forEach((cell, i) => {
    const key = clean(cell);
    if (key) index[key] = i;
  });
  return index;
}

function cell(row, index, key) {
  const i = index[key];
  return i == null ? "" : row[i];
}

const descriptions = new Map();
for (const row of extract.descriptions ?? []) {
  const sku = clean(row.SKU).toUpperCase();
  if (!sku) continue;
  descriptions.set(sku, row);
}

function customerShipping(kind, shippingText) {
  if (kind === "cake") {
    return [
      "Shipping:",
      "Next Day: $22.99",
      "2nd Day: $15.99",
      "Saturday Next Day: $27.99",
    ].join("\n");
  }
  if (kind === "flower") return "Shipping: $5";
  const text = clean(shippingText);
  if (/free/i.test(text)) return "Shipping: Free";
  return `Shipping: ${text}`;
}

function descriptionFor(sku, includes, size, kind, shippingText) {
  const sheet = descriptions.get(sku);
  const full = clean(sheet?.["Full Description (Ready to Paste)"]);
  const parts = [];
  if (full) parts.push(full);
  else {
    const description = clean(sheet?.Description);
    const details = clean(sheet?.["Product Details"]);
    const disclaimer = clean(sheet?.Disclaimer);
    if (description) parts.push(description);
    if (details) parts.push(`Product Details:\n\n${details}`);
    if (disclaimer) parts.push(disclaimer);
  }
  const includeText = clean(includes);
  if (includeText && !parts.join("\n").includes(includeText.slice(0, 40))) {
    parts.push(`Includes:\n${includeText}`);
  }
  const sizeText = clean(size);
  if (sizeText && !parts.join("\n").includes(sizeText)) parts.push(sizeText);
  parts.push(customerShipping(kind, shippingText));
  return parts.filter(Boolean).join("\n\n");
}

function rowsOf(sheetName, kind, categorySlug) {
  const rows = extract[sheetName];
  const index = headerIndex(rows);
  const products = [];
  for (const row of rows) {
    const sku = clean(cell(row, index, "SKU")).toUpperCase();
    if (!/^TF/.test(sku)) continue;
    const name = oneLine(cell(row, index, "TF Name"));
    const price = money(cell(row, index, "Final Price for website"));
    const vendorCost = money(cell(row, index, "TF Price"));
    const flat = kind === "cake" ? null : shippingUsd(cell(row, index, "Shipping Cost"));
    if (!name || price == null || vendorCost == null) {
      throw new Error(`Missing name or price for ${sku}`);
    }
    if (kind !== "cake" && flat == null) throw new Error(`Missing shipping for ${sku}`);
    const weight = kind === "flower" ? 24 : 48;
    products.push({
      name,
      slug: slugify(name, sku),
      description: descriptionFor(
        sku,
        cell(row, index, "Includes"),
        cell(row, index, "Size"),
        kind,
        cell(row, index, "Shipping Cost")
      ),
      price,
      currency: "USD",
      categorySlug,
      images: [],
      sku,
      inventory: 500,
      tags: [
        "orange-county-product",
        "occasion-christmas",
        "occasion-new-year",
        "occasion-valentines",
        kind,
      ],
      vendorSlug: "orange-county",
      vendorCost,
      shippingUsd: kind === "cake" ? undefined : flat,
      shippingKind: kind,
      seoTitle: `${name} | Orange County product`,
      seoDescription: descriptionFor(sku, "", "", kind, "").slice(0, 160),
      published: true,
      couponExcluded: true,
      weightOz: weight,
      lengthIn: kind === "cake" ? 10 : 12,
      widthIn: kind === "cake" ? 10 : 8,
      heightIn: kind === "cake" ? 6 : 6,
    });
  }
  return products;
}

const products = [
  ...rowsOf("flowers", "flower", "orange-county-flowers"),
  ...rowsOf("hampers", "hamper", "orange-county-hampers"),
  ...rowsOf("cakes", "cake", "orange-county-cakes"),
];

const skus = products.map((p) => p.sku);
if (new Set(skus).size !== skus.length) throw new Error("Duplicate SKU");
if (products.length !== 26) throw new Error(`Expected 26 products, got ${products.length}`);
if (products.some((p) => /Saturday 2nd Day/i.test(p.description))) {
  throw new Error("Saturday 2nd Day leaked into a customer description");
}
if (products.some((p) => p.description.includes("TF Price"))) {
  throw new Error("TF Price leaked into a customer description");
}

const catalog = { products };
const internalTargets = [
  "scripts/data/orange-county-occasion-products.json",
  "apps/api/src/data/orange-county-occasion-products.json",
];
for (const target of internalTargets) {
  const path = join(root, target);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
}

const publicProducts = products.map(({ vendorCost: _cost, ...product }) => product);
const publicPath = join(root, "apps/web/src/data/orange-county-occasion-products.json");
mkdirSync(dirname(publicPath), { recursive: true });
writeFileSync(publicPath, `${JSON.stringify({ products: publicProducts }, null, 2)}\n`);

const counts = {
  flowers: products.filter((p) => p.shippingKind === "flower").length,
  hampers: products.filter((p) => p.shippingKind === "hamper").length,
  cakes: products.filter((p) => p.shippingKind === "cake").length,
};
console.log(JSON.stringify({ counts, skus, shipping: products.map((p) => [p.sku, p.price, p.vendorCost, p.shippingUsd ?? "cake"]) }, null, 2));
