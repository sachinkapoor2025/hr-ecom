/**
 * Build the Orange County occasion catalog from the extracted Excel rows.
 * Source: scripts/tmp-tf-extract.json (from TF_Bouquet_Gourmet_Hamper_Cakes_with_Descriptions.xlsx).
 * Writes the same JSON for the importer, the storefront, and the API bundle.
 */
import { execFileSync } from "child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { dirname, extname, join } from "path";
import XLSX from "xlsx";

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

const WORKBOOK =
  process.env.OCCASION_XLSX ||
  "c:/Users/dell/Downloads/TF_Bouquet_Gourmet_Hamper_Cakes_with_Descriptions.xlsx";

/** Copy each embedded sheet photo next to its SKU so listing cards have a real image. */
function attachWorkbookImages(products) {
  if (!existsSync(WORKBOOK)) {
    console.warn(`Workbook not found at ${WORKBOOK}; product images were left unchanged`);
    return;
  }
  const dir = mkdtempSync(join(tmpdir(), "tf-xlsx-"));
  try {
    execFileSync(
      "tar",
      ["-xf", WORKBOOK, "-C", dir, "xl/drawings", "xl/media", "xl/worksheets/_rels"],
      { stdio: "ignore" }
    );
    const wb = XLSX.readFile(WORKBOOK);
    const sheets = [
      ["Flowers", 1],
      ["Hampers", 2],
      ["Cake", 3],
    ];
    const mediaBySku = new Map();
    for (const [name, sheetIndex] of sheets) {
      const rels = readFileSync(join(dir, "xl/worksheets/_rels", `sheet${sheetIndex}.xml.rels`), "utf8");
      const drawing = rels.match(/drawings\/(drawing\d+\.xml)/)?.[1];
      if (!drawing) continue;
      const drawingXml = readFileSync(join(dir, "xl/drawings", drawing), "utf8");
      const relXml = readFileSync(join(dir, "xl/drawings/_rels", `${drawing}.rels`), "utf8");
      const mediaByRid = {};
      for (const match of relXml.matchAll(/Id="(rId\d+)"[^>]*Target="([^"]+)"/g)) {
        mediaByRid[match[1]] = match[2].replace(/^\.\.\/media\//, "");
      }
      const mediaByRow = new Map();
      for (const block of drawingXml.split(/<xdr:(?:one|two)CellAnchor>/).slice(1)) {
        const row = Number(block.match(/<xdr:row>(\d+)<\/xdr:row>/)?.[1]);
        const rid = block.match(/r:embed="(rId\d+)"/)?.[1];
        if (Number.isFinite(row) && rid && mediaByRid[rid]) mediaByRow.set(row, mediaByRid[rid]);
      }
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], {
        header: 1,
        defval: "",
        blankrows: true,
        raw: false,
      });
      const header = rows.findIndex((row) => row.some((cell) => String(cell).trim() === "SKU"));
      const skuCol = header >= 0 ? rows[header].findIndex((cell) => String(cell).trim() === "SKU") : -1;
      rows.forEach((row, index) => {
        const sku = String(skuCol >= 0 ? row[skuCol] : "").trim().toUpperCase();
        const media = mediaByRow.get(index);
        if (/^TF/.test(sku) && media) mediaBySku.set(sku, media);
      });
    }

    const publicDir = join(root, "apps/web/public/occasion-products");
    mkdirSync(publicDir, { recursive: true });
    let attached = 0;
    for (const product of products) {
      const media = mediaBySku.get(product.sku);
      if (!media) {
        product.images = [];
        continue;
      }
      const ext = extname(media).toLowerCase() || ".jpg";
      const filename = `${product.sku}${ext}`;
      copyFileSync(join(dir, "xl/media", basenameSafe(media)), join(publicDir, filename));
      product.images = [`/occasion-products/${filename}`];
      attached += 1;
    }
    const missing = products.filter((product) => product.images.length === 0).map((product) => product.sku);
    console.log(`Attached images for ${attached}/${products.length}`);
    if (missing.length) console.warn(`No image for: ${missing.join(", ")}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function basenameSafe(file) {
  return file.split("/").pop();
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

attachWorkbookImages(products);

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
