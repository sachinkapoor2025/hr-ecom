/**
 * BlossomPot flowers, cakes, hampers, and gift combos.
 * Creates the DynamoDB row on first product or cart view. Does not overwrite an existing row.
 */
import { GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { categoryKeys, metaDescription, productKeys } from "@hr-ecom/shared";
import catalogJson from "../data/blossompot-products.json";
import { docClient, PRODUCTS_TABLE, now } from "./db";

type CatalogProduct = {
  name: string;
  slug: string;
  description: string;
  price: number;
  currency?: "USD" | "INR";
  categorySlug: string;
  images?: string[];
  sku?: string;
  inventory?: number;
  tags?: string[];
  seoTitle?: string;
  seoDescription?: string;
  published?: boolean;
  weightOz?: number;
  lengthIn?: number;
  widthIn?: number;
  heightIn?: number;
};

const CATEGORIES: Record<string, { name: string; description: string; sortOrder: number }> = {
  "orange-county-flowers": {
    name: "Flowers",
    description: "Flower arrangements for delivery in the United States.",
    sortOrder: 40,
  },
  "orange-county-hampers": {
    name: "Hampers",
    description: "Gift hampers for delivery in the United States.",
    sortOrder: 41,
  },
  "orange-county-cakes": {
    name: "Cakes",
    description: "Celebration cakes for delivery in the United States.",
    sortOrder: 42,
  },
  "gift-combos": {
    name: "Combo Products",
    description: "Flower, cake, and hamper combinations.",
    sortOrder: 43,
  },
};

const products = (catalogJson as unknown as { products: CatalogProduct[] }).products ?? [];
const bySlug = new Map(products.map((product) => [product.slug, product]));

export function getBundledBlossompotProduct(slug: string): CatalogProduct | undefined {
  return bySlug.get(slug);
}

async function ensureCategory(slug: string, ts: string) {
  const meta = CATEGORIES[slug];
  if (!meta) return;
  const existing = await docClient.send(
    new GetCommand({
      TableName: PRODUCTS_TABLE,
      Key: { PK: categoryKeys.pk(slug), SK: categoryKeys.sk() },
    })
  );
  if (existing.Item) return;
  await docClient.send(
    new PutCommand({
      TableName: PRODUCTS_TABLE,
      Item: {
        name: meta.name,
        slug,
        description: meta.description,
        seoTitle: meta.name,
        seoDescription: metaDescription(meta.description),
        published: true,
        sortOrder: meta.sortOrder,
        PK: categoryKeys.pk(slug),
        SK: categoryKeys.sk(),
        GSI1PK: categoryKeys.gsi1pk(),
        GSI1SK: categoryKeys.gsi1sk(meta.sortOrder, slug),
        createdAt: ts,
        updatedAt: ts,
      },
    })
  );
}

export async function ensureBlossompotProductInDb(slug: string): Promise<Record<string, unknown> | null> {
  const bundled = bySlug.get(slug);
  if (!bundled) return null;

  const ts = now();
  await ensureCategory(bundled.categorySlug, ts);
  const key = { PK: productKeys.pk(slug), SK: productKeys.sk() };
  const existing = await docClient.send(new GetCommand({ TableName: PRODUCTS_TABLE, Key: key }));
  if (existing.Item) return existing.Item as Record<string, unknown>;

  const images = (bundled.images ?? []).slice(0, 4);
  const item = {
    name: bundled.name,
    slug: bundled.slug,
    description: bundled.description,
    price: bundled.price,
    currency: bundled.currency ?? "USD",
    categorySlug: bundled.categorySlug,
    images,
    sku: bundled.sku,
    inventory: bundled.inventory ?? 200,
    tags: bundled.tags ?? ["blossompot"],
    seoTitle: bundled.seoTitle,
    seoDescription: bundled.seoDescription,
    published: bundled.published !== false,
    weightOz: bundled.weightOz ?? 32,
    lengthIn: bundled.lengthIn ?? 12,
    widthIn: bundled.widthIn ?? 8,
    heightIn: bundled.heightIn ?? 6,
    PK: productKeys.pk(slug),
    SK: productKeys.sk(),
    GSI1PK: productKeys.gsi1pk(bundled.categorySlug),
    GSI1SK: productKeys.gsi1sk(slug),
    createdAt: ts,
    updatedAt: ts,
  };
  await docClient.send(new PutCommand({ TableName: PRODUCTS_TABLE, Item: item }));
  return item;
}
