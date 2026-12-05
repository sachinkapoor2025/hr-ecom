/**
 * Use BlossomPot collection pages to place hampers, then add the three combos.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const files = [
  "scripts/data/blossompot-products.json",
  "apps/api/src/data/blossompot-products.json",
  "apps/web/src/data/blossompot-products.json",
];

async function slugs(url) {
  const html = await (await fetch(url)).text();
  return new Set([...html.matchAll(/\/products\/([a-z0-9-]+)/g)].map((m) => m[1]));
}

const hampers = await slugs("https://www.blossompot.com/gift-hampers");
const cakes = await slugs("https://www.blossompot.com/cakes");

function kindOf(categorySlug) {
  if (categorySlug === "orange-county-cakes") return "cake";
  if (categorySlug === "orange-county-hampers") return "hamper";
  if (categorySlug === "gift-combos") return "combo";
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
    `The price is $${Number(price).toFixed(2)} USD. Add a gift message at checkout. Pay in USD or INR.`,
  ].join(" ");
}

function categoryFor(product) {
  const name = product.name;
  const onHamper = hampers.has(product.slug);
  const onCake = cakes.has(product.slug);
  if (/\bhamper\b|\bbasket\b|\bgift tower\b/i.test(name)) return "orange-county-hampers";
  if (onHamper && onCake && /\bcake\b/i.test(name)) return "orange-county-cakes";
  if (onHamper && !onCake) return "orange-county-hampers";
  if (onCake) return "orange-county-cakes";
  return product.categorySlug;
}

const catalog = JSON.parse(readFileSync(join(root, files[0]), "utf8"));
let moved = 0;
const products = catalog.products.filter((product) => product.categorySlug !== "gift-combos");
for (const product of products) {
  const next = categoryFor(product);
  if (next !== product.categorySlug) moved += 1;
  product.categorySlug = next;
  const kind = kindOf(next);
  product.tags = ["blossompot", kind];
  product.description = descriptionFor(product.name, next, product.price);
  product.seoDescription = product.description.slice(0, 160);
  product.images = [...new Set((product.images ?? []).map((url) => url.split("?")[0]))].slice(0, 4);
  delete product.includes;
}

function uniqueImages(parts) {
  const seen = new Set();
  const out = [];
  for (const part of parts) {
    for (const url of part.images ?? []) {
      const clean = url.split("?")[0];
      if (seen.has(clean)) continue;
      seen.add(clean);
      out.push(clean);
      if (out.length >= 4) return out;
    }
  }
  return out;
}

function combo(id, name, description, parts) {
  const price = Math.round(parts.reduce((sum, part) => sum + part.price, 0) * 100) / 100;
  return {
    name,
    slug: id,
    description,
    price,
    currency: "USD",
    categorySlug: "gift-combos",
    images: uniqueImages(parts),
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
  };
}

const flower = products.find((p) => p.slug === "50-red-roses");
const cake = products.find((p) => p.slug === "anniversary-triple-chocolate-enrobed-brownie-cake");
const hamper = products.find((p) => p.slug === "pop-fizz-sparkling-rose-wine-and-women-fragrance-gift-hamper");
if (!flower || !cake || !hamper) {
  throw new Error(`Missing combo parts flower=${Boolean(flower)} cake=${Boolean(cake)} hamper=${Boolean(hamper)}`);
}
if (flower.categorySlug !== "orange-county-flowers") throw new Error(`flower category ${flower.categorySlug}`);
if (cake.categorySlug !== "orange-county-cakes") throw new Error(`cake category ${cake.categorySlug}`);
if (hamper.categorySlug !== "orange-county-hampers") throw new Error(`hamper category ${hamper.categorySlug}`);

const combos = [
  combo(
    "flower-and-cake-combo",
    "Flower & Cake Gift Combo",
    `Send flowers and a celebration cake together. This combo includes ${flower.name} ($${flower.price.toFixed(2)}) and ${cake.name} ($${cake.price.toFixed(2)}). The combo price is the sum of those two gifts. Both are packed in the United States for one United States delivery address. Add a gift message at checkout. Standard USA delivery is about 5 business days after dispatch.`,
    [flower, cake]
  ),
  combo(
    "cake-and-hamper-combo",
    "Cake & Hamper Gift Combo",
    `Send a celebration cake with a gift hamper. This combo includes ${cake.name} ($${cake.price.toFixed(2)}) and ${hamper.name} ($${hamper.price.toFixed(2)}). The combo price is the sum of those two gifts. Both are packed in the United States for one United States delivery address. Add a gift message at checkout. Standard USA delivery is about 5 business days after dispatch.`,
    [cake, hamper]
  ),
  combo(
    "flower-and-hamper-combo",
    "Flower & Hamper Gift Combo",
    `Send flowers with a gift hamper. This combo includes ${flower.name} ($${flower.price.toFixed(2)}) and ${hamper.name} ($${hamper.price.toFixed(2)}). The combo price is the sum of those two gifts. Both are packed in the United States for one United States delivery address. Add a gift message at checkout. Standard USA delivery is about 5 business days after dispatch.`,
    [flower, hamper]
  ),
];

const counts = { flowers: 0, cakes: 0, hampers: 0, combos: combos.length, moved };
for (const product of products) {
  if (product.categorySlug === "orange-county-flowers") counts.flowers += 1;
  else if (product.categorySlug === "orange-county-cakes") counts.cakes += 1;
  else if (product.categorySlug === "orange-county-hampers") counts.hampers += 1;
}
catalog.products = [...products, ...combos];
const json = `${JSON.stringify(catalog, null, 2)}\n`;
for (const relative of files) writeFileSync(join(root, relative), json);
console.log(JSON.stringify({ counts, combos: combos.map((c) => ({ name: c.name, price: c.price, images: c.images.length })) }, null, 2));
