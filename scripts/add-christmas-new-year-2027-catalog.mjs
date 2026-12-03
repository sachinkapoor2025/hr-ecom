/**
 * Append the Christmas & New Year 2027 catalogue without changing existing products.
 * Customer price is the Final Price column. TF Price is stored only as vendorCost
 * on the internal catalog files.
 */
import { execFileSync } from "child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { dirname, extname, join } from "path";
import XLSX from "xlsx";

const root = process.cwd();
const workbook =
  process.env.OCCASION_XLSX ||
  "c:/Users/dell/Downloads/Christmas & New year catalogue 2027 (1).xlsx";

const FLOWER_SKUS = new Set(["CH2026-01", "CH2026-02", "CH2026-03", "CH2026-09", "CH2026-10"]);

function clean(value) {
  return String(value ?? "")
    .replace(/&amp;/g, "&")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function money(value) {
  const n = Number(String(value ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.round(n * 100) / 100;
}

function slugify(name, sku) {
  const base = clean(name)
    .normalize("NFKD")
    .replace(/&/g, " and ")
    .replace(/[^a-zA-Z0-9\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
  return `${base}-${sku.toLowerCase()}`;
}

function includesBlock(raw) {
  let text = clean(raw);
  if (/^ncludes:/i.test(text)) text = `I${text}`;
  if (!/^includes:/i.test(text)) text = `Includes:\n${text}`;
  return text;
}

function imagesBySku() {
  const dir = mkdtempSync(join(tmpdir(), "xmas-2027-"));
  const mapped = new Map();
  try {
    execFileSync("tar", ["-xf", workbook, "-C", dir, "xl/drawings", "xl/media", "xl/worksheets/_rels"], {
      stdio: "ignore",
    });
    const rels = readFileSync(join(dir, "xl/worksheets/_rels/sheet1.xml.rels"), "utf8");
    const drawing = rels.match(/drawings\/(drawing\d+\.xml)/)?.[1];
    if (!drawing) return { mapped, dir };
    const drawingXml = readFileSync(join(dir, "xl/drawings", drawing), "utf8");
    const relXml = readFileSync(join(dir, "xl/drawings/_rels", `${drawing}.rels`), "utf8");
    const mediaByRid = {};
    for (const match of relXml.matchAll(/Id="(rId\d+)"[^>]*Target="([^"]+)"/g)) {
      mediaByRid[match[1]] = match[2].replace(/^\.\.\/media\//, "");
    }
    const mediaByRow = new Map();
    for (const block of drawingXml.split(/<xdr:(?:one|two)CellAnchor[\s>]/).slice(1)) {
      const row = Number(block.match(/<xdr:row>(\d+)<\/xdr:row>/)?.[1]);
      const rid = block.match(/r:embed="(rId\d+)"/)?.[1];
      if (Number.isFinite(row) && rid && mediaByRid[rid]) mediaByRow.set(row, mediaByRid[rid]);
    }
    const wb = XLSX.readFile(workbook);
    const rows = XLSX.utils.sheet_to_json(wb.Sheets.Sheet1, { header: 1, defval: "", raw: false });
    const header = rows.findIndex((row) => row.some((cell) => String(cell).trim() === "SKU"));
    const skuCol = rows[header].findIndex((cell) => String(cell).trim() === "SKU");
    rows.forEach((row, index) => {
      const sku = String(row[skuCol] ?? "").trim().toUpperCase();
      const media = mediaByRow.get(index + 1);
      if (sku && media) mapped.set(sku, { media, dir });
    });
    return { mapped, dir };
  } catch (error) {
    rmSync(dir, { recursive: true, force: true });
    throw error;
  }
}

function readSheet() {
  const wb = XLSX.readFile(workbook);
  const rows = XLSX.utils.sheet_to_json(wb.Sheets.Sheet1, { header: 1, defval: "", raw: false });
  const header = rows[0].map((cell) => clean(cell));
  const index = Object.fromEntries(header.map((key, i) => [key, i]));
  const products = [];
  for (const row of rows.slice(1)) {
    const sku = clean(row[index.SKU]).toUpperCase();
    if (!sku) continue;
    const name = clean(row[index["TF Name"]]).replace(/\s+/g, " ");
    const price = money(row[index["Final Price"]]);
    const vendorCost = money(row[index["TF Price"]]);
    if (!name || price == null || vendorCost == null) {
      throw new Error(`Missing name or final price for ${sku}`);
    }
    const kind = FLOWER_SKUS.has(sku) ? "flower" : "hamper";
    const description = [clean(row[index.Description]), includesBlock(row[index.Includes])].filter(Boolean).join("\n\n");
    if (/TF Price/i.test(description) || /TF Price/i.test(name)) {
      throw new Error(`TF Price leaked into ${sku}`);
    }
    products.push({
      name,
      slug: slugify(name, sku),
      description,
      price,
      currency: "USD",
      categorySlug: kind === "flower" ? "orange-county-flowers" : "orange-county-hampers",
      images: [],
      sku,
      inventory: 500,
      tags: ["orange-county-product", "occasion-christmas", "occasion-new-year", kind],
      vendorSlug: "orange-county",
      vendorCost,
      shippingKind: kind,
      seoTitle: `${name} | Orange County product`,
      seoDescription: description.replace(/\s+/g, " ").slice(0, 160),
      published: true,
      couponExcluded: true,
      weightOz: kind === "flower" ? 24 : 48,
      lengthIn: 12,
      widthIn: 8,
      heightIn: 6,
    });
  }
  return products;
}

const incoming = readSheet();
const { mapped, dir } = imagesBySku();
const publicDir = join(root, "apps/web/public/occasion-products");
mkdirSync(publicDir, { recursive: true });
const missingImages = [];
try {
  for (const product of incoming) {
    const image = mapped.get(product.sku);
    if (!image) {
      missingImages.push(product.sku);
      continue;
    }
    const ext = extname(image.media).toLowerCase() || ".jpg";
    const filename = `${product.sku}${ext}`;
    copyFileSync(join(image.dir, "xl/media", image.media.split("/").pop()), join(publicDir, filename));
    product.images = [`/occasion-products/${filename}`];
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}

function append(path, products, { includeCost }) {
  const current = JSON.parse(readFileSync(path, "utf8"));
  const before = JSON.stringify(current.products);
  const skus = new Set(current.products.map((product) => product.sku));
  const slugs = new Set(current.products.map((product) => product.slug));
  let added = 0;
  for (const product of products) {
    if (skus.has(product.sku) || slugs.has(product.slug)) {
      const existing = current.products.find((row) => row.sku === product.sku);
      if (
        existing &&
        String(existing.sku).startsWith("CH2026") &&
        (!existing.images || existing.images.length === 0) &&
        product.images.length > 0
      ) {
        existing.images = product.images;
      }
      continue;
    }
    const copy = { ...product };
    if (!includeCost) delete copy.vendorCost;
    current.products.push(copy);
    added += 1;
  }
  const original = JSON.parse(before);
  const changedExisting = current.products.slice(0, original.length).filter((product, index) => {
    const previous = original[index];
    if (String(previous.sku).startsWith("CH2026")) {
      const { images: _next, ...rest } = product;
      const { images: _prev, ...prevRest } = previous;
      return JSON.stringify(rest) !== JSON.stringify(prevRest);
    }
    return JSON.stringify(product) !== JSON.stringify(previous);
  });
  if (changedExisting.length) {
    throw new Error(`Existing products changed in ${path}: ${changedExisting.map((product) => product.sku).join(", ")}`);
  }
  writeFileSync(path, `${JSON.stringify(current, null, 2)}\n`);
  return added;
}

const internal = [
  "scripts/data/orange-county-occasion-products.json",
  "apps/api/src/data/orange-county-occasion-products.json",
];
const added = append(join(root, internal[0]), incoming, { includeCost: true });
append(join(root, internal[1]), incoming, { includeCost: true });
append(join(root, "apps/web/src/data/orange-county-occasion-products.json"), incoming, { includeCost: false });

const publicCatalog = JSON.parse(readFileSync(join(root, "apps/web/src/data/orange-county-occasion-products.json"), "utf8"));
const leaked = publicCatalog.products.filter(
  (product) =>
    product.vendorCost != null ||
    /TF Price/i.test(product.description || "") ||
    /TF Price/i.test(JSON.stringify(product))
);
if (leaked.length) throw new Error(`TF price leaked on ${leaked.map((product) => product.sku).join(", ")}`);

console.log(
  JSON.stringify(
    {
      added,
      incoming: incoming.map((product) => ({
        sku: product.sku,
        name: product.name,
        price: product.price,
        vendorCost: product.vendorCost,
        category: product.categorySlug,
        image: product.images[0] ?? null,
      })),
      missingImages,
    },
    null,
    2
  )
);
