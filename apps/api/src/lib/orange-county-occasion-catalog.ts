/**
 * Bundled Orange County flowers, hampers, and cakes.
 * Creates the DynamoDB row on first product or cart view. Does not touch Rakhi hampers.
 */
import { GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import {
  ORANGE_COUNTY_PRODUCT_INVENTORY,
  VENDOR_ORANGE_COUNTY,
  categoryKeys,
  metaDescription,
  productKeys,
} from "@hr-ecom/shared";
import catalogJson from "../data/orange-county-occasion-products.json";
import { docClient, PRODUCTS_TABLE, now } from "./db";

type CatalogProduct = {
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: "USD" | "INR";
  categorySlug: string;
  images?: string[];
  sku?: string;
  tags?: string[];
  vendorSlug?: string;
  vendorCost?: number;
  seoTitle?: string;
  seoDescription?: string;
  published?: boolean;
  couponExcluded?: boolean;
  weightOz?: number;
  lengthIn?: number;
  widthIn?: number;
  heightIn?: number;
};

const CATEGORIES: Record<string, { name: string; description: string; sortOrder: number }> = {
  "orange-county-flowers": {
    name: "Orange County product",
    description: "Orange County flowers for Christmas, New Year, and Valentine's Day.",
    sortOrder: 40,
  },
  "orange-county-hampers": {
    name: "Orange County product",
    description: "Orange County gourmet hampers for Christmas, New Year, and Valentine's Day.",
    sortOrder: 41,
  },
  "orange-county-cakes": {
    name: "Orange County product",
    description: "Orange County cakes for Christmas, New Year, and Valentine's Day.",
    sortOrder: 42,
  },
  "gift-combos": {
    name: "Combo Products",
    description: "Flower and cake combinations packed for one United States delivery address.",
    sortOrder: 43,
  },
};

const products = (catalogJson as unknown as { products: CatalogProduct[] }).products ?? [];
const bySlug = new Map(products.map((product) => [product.slug, product]));

export function getBundledOrangeCountyOccasionProduct(slug: string): CatalogProduct | undefined {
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
        seoTitle: "Orange County product",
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

export async function ensureOrangeCountyOccasionProductInDb(
  slug: string
): Promise<Record<string, unknown> | null> {
  const bundled = bySlug.get(slug);
  if (!bundled) return null;

  const ts = now();
  await ensureCategory(bundled.categorySlug, ts);
  const key = { PK: productKeys.pk(slug), SK: productKeys.sk() };
  const existing = await docClient.send(new GetCommand({ TableName: PRODUCTS_TABLE, Key: key }));
  if (existing.Item) return existing.Item as Record<string, unknown>;

  const item = {
    name: bundled.name,
    slug: bundled.slug,
    description: bundled.description,
    price: bundled.price,
    currency: bundled.currency ?? "USD",
    categorySlug: bundled.categorySlug,
    images: bundled.images ?? [],
    sku: bundled.sku,
    inventory: ORANGE_COUNTY_PRODUCT_INVENTORY,
    tags: bundled.tags ?? ["orange-county-product"],
    vendorSlug: bundled.vendorSlug ?? VENDOR_ORANGE_COUNTY,
    vendorCost: bundled.vendorCost,
    seoTitle: bundled.seoTitle,
    seoDescription: bundled.seoDescription,
    published: bundled.published !== false,
    couponExcluded: bundled.couponExcluded === true,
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
