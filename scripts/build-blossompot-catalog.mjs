/**
 * Pull the live BlossomPot product catalogue into UsaRakhi catalog JSON.
 * Existing Orange County rows are left untouched. Matching names are skipped.
 *
 *   node scripts/build-blossompot-catalog.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const OUT = [
  "scripts/data/blossompot-products.json",
  "apps/api/src/data/blossompot-products.json",
  "apps/web/src/data/blossompot-products.json",
];

const MAX_IMAGES = 4;
const CONCURRENCY = 8;

function normName(value) {
  return value.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
}

function existingNames() {
  const file = join(root, "scripts/data/orange-county-occasion-products.json");
  const catalog = JSON.parse(readFileSync(file, "utf8"));
  const names = new Set();
  for (const product of catalog.products ?? []) {
    names.add(normName(product.name));
    names.add(product.slug);
  }
  return names;
}

function categoryFor(raw, name) {
  const value = `${raw ?? ""} ${name}`.toLowerCase();
  if (/\bcakes?\b|cheesecake|brownie/.test(value)) return "orange-county-cakes";
  if (/\bhamper\b|\bbasket\b|\bgift tower\b|\btreats?\b/.test(value) && !/\bbouquet\b|\brose\b/.test(value)) {
    return "orange-county-hampers";
  }
  if (/\bflower|\bbouquet|\brose|\borchid|\blily|\bbloom|\bplant\b/.test(value)) return "orange-county-flowers";
  if (/\bhamper\b|\bbasket\b|\bgift\b/.test(value)) return "orange-county-hampers";
  return null;
}

function kindOf(categorySlug) {
  if (categorySlug === "orange-county-cakes") return "cake";
  if (categorySlug === "orange-county-hampers") return "hamper";
  return "flower";
}

function descriptionFor(name, categorySlug, price) {
  const kind = kindOf(categorySlug);
  const lead =
    kind === "cake"
      ? `${name} is a celebration cake prepared for a United States delivery address.`
      : kind === "hamper"
        ? `${name} is a gift hamper prepared for a United States delivery address. The product name is what gets packed.`
        : `${name} is a flower arrangement prepared for a United States delivery address.`;
  return [
    lead,
    "It is packed in the United States and shipped as a domestic parcel. Standard delivery is about 5 business days after dispatch.",
    `The price is $${price.toFixed(2)} USD. Add a gift message at checkout. Pay in USD or INR.`,
  ].join(" ");
}

function uniqueImages(urls) {
  const seen = new Set();
  const out = [];
  for (const url of urls) {
    const clean = String(url).split("?")[0].trim();
    if (!/^https?:\/\//i.test(clean)) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
    if (out.length >= MAX_IMAGES) break;
  }
  return out;
}

async function fetchText(url) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { redirect: "follow" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.text();
    } catch (error) {
      lastError = error;
      await new Promise((resolveWait) => setTimeout(resolveWait, 400 * (attempt + 1)));
    }
  }
  throw lastError;
}

function productFromHtml(html, url) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => {
    try {
      return JSON.parse(m[1]);
    } catch {
      return null;
    }
  });
  const product = blocks.find((block) => block && block["@type"] === "Product");
  if (!product?.name || !product.offers) return null;
  const offer = Array.isArray(product.offers) ? product.offers[0] : product.offers;
  const price = Number(offer?.price);
  if (!Number.isFinite(price) || price <= 0) return null;
  const availability = String(offer?.availability ?? "");
  if (availability && !availability.endsWith("InStock")) return { skip: "out-of-stock", name: product.name };
  const slug = url.split("/").filter(Boolean).pop();
  const categorySlug = categoryFor(product.category, product.name);
  if (!categorySlug) return { skip: "uncategorized", name: product.name, category: product.category };
  const pageImages = [...html.matchAll(/https:\/\/static-assets-prod\.fnp\.com[^"'\\\s)]+/g)].map((m) => m[0]);
  const schemaImages = Array.isArray(product.image) ? product.image : product.image ? [product.image] : [];
  const images = uniqueImages([...schemaImages, ...pageImages]);
  if (images.length === 0) return { skip: "no-image", name: product.name };
  const kind = kindOf(categorySlug);
  return {
    name: String(product.name).trim(),
    slug,
    description: descriptionFor(product.name, categorySlug, price),
    price,
    currency: "USD",
    categorySlug,
    images,
    sku: `BP-${slug}`.slice(0, 80).toUpperCase(),
    inventory: 200,
    tags: ["blossompot", kind],
    seoTitle: `${product.name} | Send to USA | UsaRakhi`,
    seoDescription: descriptionFor(product.name, categorySlug, price).slice(0, 160),
    published: true,
    weightOz: kind === "cake" ? 48 : kind === "hamper" ? 32 : 24,
    lengthIn: 12,
    widthIn: 8,
    heightIn: kind === "cake" ? 6 : 8,
  };
}

async function mapPool(items, limit, worker) {
  const results = new Array(items.length);
  let index = 0;
  async function run() {
    while (index < items.length) {
      const current = index++;
      results[current] = await worker(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: limit }, () => run()));
  return results;
}

function comboProduct(id, name, description, parts) {
  const price = Math.round(parts.reduce((sum, part) => sum + part.price, 0) * 100) / 100;
  const images = uniqueImages(parts.flatMap((part) => part.images ?? []));
  return {
    name,
    slug: id,
    description,
    price,
    currency: "USD",
    categorySlug: "gift-combos",
    images,
    sku: id.toUpperCase(),
    inventory: 200,
    tags: ["blossompot", "gift-combo"],
    seoTitle: `${name} | UsaRakhi`,
    seoDescription: description.slice(0, 160),
    published: true,
    weightOz: 64,
    lengthIn: 14,
    widthIn: 12,
    heightIn: 8,
    includes: parts.map((part) => ({ name: part.name, slug: part.slug, price: part.price })),
  };
}

const taken = existingNames();
const sitemap = await fetchText("https://www.blossompot.com/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]*\/products\/[^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`BlossomPot product URLs: ${urls.length}`);

const skipped = [];
const products = [];
let done = 0;
await mapPool(urls, CONCURRENCY, async (url) => {
  done += 1;
  if (done % 40 === 0) console.log(`fetched ${done}/${urls.length}`);
  try {
    const html = await fetchText(url);
    if (!html) {
      skipped.push({ url, reason: "missing" });
      return;
    }
    const row = productFromHtml(html, url);
    if (!row || row.skip) {
      skipped.push({ url, reason: row?.skip ?? "unparsed", name: row?.name, category: row?.category });
      return;
    }
    if (taken.has(normName(row.name)) || taken.has(row.slug)) {
      skipped.push({ url, reason: "duplicate", name: row.name });
      return;
    }
    taken.add(normName(row.name));
    taken.add(row.slug);
    products.push(row);
  } catch (error) {
    skipped.push({ url, reason: error instanceof Error ? error.message : "error" });
  }
});

products.sort((a, b) => a.categorySlug.localeCompare(b.categorySlug) || a.name.localeCompare(b.name));

const flowers = products.filter((p) => p.categorySlug === "orange-county-flowers");
const cakes = products.filter((p) => p.categorySlug === "orange-county-cakes");
const hampers = products.filter((p) => p.categorySlug === "orange-county-hampers");
const flower = flowers.find((p) => p.slug === "50-red-roses") ?? flowers[0];
const cake = cakes.find((p) => /chocolate/i.test(p.name) && !/cupcake/i.test(p.name)) ?? cakes[0];
const hamper = hampers.find((p) => /hamper|basket/i.test(p.name)) ?? hampers[0];

const combos = [];
if (flower && cake) {
  combos.push(
    comboProduct(
      "flower-and-cake-combo",
      "Flower & Cake Gift Combo",
      `Send a flower arrangement and a celebration cake together. This combo includes ${flower.name} ($${flower.price.toFixed(2)}) and ${cake.name} ($${cake.price.toFixed(2)}). The combo price is the sum of those two gifts. Both are packed in the United States for one United States delivery address. Add a gift message at checkout. Standard USA delivery is about 5 business days after dispatch.`,
      [flower, cake]
    )
  );
}
if (cake && hamper) {
  combos.push(
    comboProduct(
      "cake-and-hamper-combo",
      "Cake & Hamper Gift Combo",
      `Send a celebration cake with a gift hamper. This combo includes ${cake.name} ($${cake.price.toFixed(2)}) and ${hamper.name} ($${hamper.price.toFixed(2)}). The combo price is the sum of those two gifts. Both are packed in the United States for one United States delivery address. Add a gift message at checkout. Standard USA delivery is about 5 business days after dispatch.`,
      [cake, hamper]
    )
  );
}
if (flower && hamper) {
  combos.push(
    comboProduct(
      "flower-and-hamper-combo",
      "Flower & Hamper Gift Combo",
      `Send flowers with a gift hamper. This combo includes ${flower.name} ($${flower.price.toFixed(2)}) and ${hamper.name} ($${hamper.price.toFixed(2)}). The combo price is the sum of those two gifts. Both are packed in the United States for one United States delivery address. Add a gift message at checkout. Standard USA delivery is about 5 business days after dispatch.`,
      [flower, hamper]
    )
  );
}

const payload = {
  source: "https://www.blossompot.com",
  generatedAt: new Date().toISOString(),
  products: [...products, ...combos],
};
const json = `${JSON.stringify(payload, null, 2)}\n`;
for (const relative of OUT) writeFileSync(join(root, relative), json);

const counts = {
  flowers: flowers.length,
  cakes: cakes.length,
  hampers: hampers.length,
  combos: combos.length,
  skipped: skipped.length,
};
console.log(JSON.stringify({ counts, comboPrices: combos.map((c) => ({ name: c.name, price: c.price, includes: c.includes })) }, null, 2));
writeFileSync(join(root, "scripts/data/blossompot-import-skipped.json"), JSON.stringify(skipped, null, 2));
