/**
 * Insert Orange County flowers, hampers, and cakes that are missing from DynamoDB.
 * Existing prices, images, and stock stay. A changed category is written through.
 *
 *   DRY_RUN=1 npm run import:orange-county-occasion
 *   ENVIRONMENT=prod npm run import:orange-county-occasion
 */
import { readFileSync } from "fs";
import { join, resolve } from "path";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import {
  ORANGE_COUNTY_PRODUCT_INVENTORY,
  VENDOR_ORANGE_COUNTY,
  categoryKeys,
  metaDescription,
  productKeys,
} from "@hr-ecom/shared";

const ENV = process.env.ENVIRONMENT ?? "prod";
const PRODUCTS_TABLE = process.env.PRODUCTS_TABLE ?? `hr-ecom-products-${ENV}`;
const DRY_RUN = process.env.DRY_RUN === "1" || process.env.DRY_RUN === "true";
const CATALOG_PATH = join(resolve(process.cwd()), "scripts/data/orange-county-occasion-products.json");

type CatalogProduct = {
  name: string;
  slug: string;
  description: string;
  price: number;
  currency?: "USD" | "INR";
  categorySlug: string;
  images?: string[];
  sku: string;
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
};

async function main() {
  const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as { products: CatalogProduct[] };
  const rows = catalog.products ?? [];
  const skus = new Set(rows.map((row) => row.sku));
  if (rows.length < 26 || skus.size !== rows.length) {
    throw new Error(`Expected at least 26 unique products, got ${rows.length}`);
  }
  console.log(`Orange County occasion import: ${rows.length} products`);
  console.log(`Table=${PRODUCTS_TABLE} DRY_RUN=${DRY_RUN}`);

  const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({ region: process.env.AWS_REGION ?? "us-east-1" }), {
    marshallOptions: { removeUndefinedValues: true },
  });
  const ts = new Date().toISOString();

  for (const [slug, meta] of Object.entries(CATEGORIES)) {
    if (DRY_RUN) {
      console.log("[dry-run] category", slug);
      continue;
    }
    const existing = await ddb.send(
      new GetCommand({ TableName: PRODUCTS_TABLE, Key: { PK: categoryKeys.pk(slug), SK: categoryKeys.sk() } })
    );
    if (existing.Item) continue;
    await ddb.send(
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

  for (const row of rows) {
    const item: Record<string, unknown> = {
      name: row.name,
      slug: row.slug,
      description: row.description,
      price: row.price,
      currency: row.currency ?? "USD",
      categorySlug: row.categorySlug,
      images: row.images ?? [],
      sku: row.sku,
      inventory: ORANGE_COUNTY_PRODUCT_INVENTORY,
      tags: row.tags ?? ["orange-county-product"],
      vendorSlug: row.vendorSlug ?? VENDOR_ORANGE_COUNTY,
      vendorCost: row.vendorCost,
      seoTitle: row.seoTitle ?? `${row.name} | Orange County product`,
      seoDescription: row.seoDescription,
      published: row.published !== false,
      couponExcluded: row.couponExcluded === true,
      weightOz: row.weightOz ?? 32,
      lengthIn: row.lengthIn ?? 12,
      widthIn: row.widthIn ?? 8,
      heightIn: row.heightIn ?? 6,
      PK: productKeys.pk(row.slug),
      SK: productKeys.sk(),
      GSI1PK: productKeys.gsi1pk(row.categorySlug),
      GSI1SK: productKeys.gsi1sk(row.slug),
      createdAt: ts,
      updatedAt: ts,
    };
    console.log(`• ${row.sku} $${row.price} cost=${row.vendorCost} ${row.categorySlug}`);
    if (DRY_RUN) continue;

    const existing = await ddb.send(
      new GetCommand({
        TableName: PRODUCTS_TABLE,
        Key: { PK: productKeys.pk(row.slug), SK: productKeys.sk() },
      })
    );
    if (existing.Item) {
      if (String(existing.Item.categorySlug ?? "") === row.categorySlug) {
        console.log(`skip existing ${row.slug}`);
        continue;
      }
      const tags = Array.isArray(existing.Item.tags) ? (existing.Item.tags as string[]) : [];
      const kindTags = new Set(["flower", "cake", "hamper"]);
      const nextTags = [...tags.filter((tag) => !kindTags.has(tag)), ...(row.tags ?? []).filter((tag) => kindTags.has(tag))];
      console.log(`update category ${row.slug} -> ${row.categorySlug}`);
      if (!DRY_RUN) {
        await ddb.send(
          new UpdateCommand({
            TableName: PRODUCTS_TABLE,
            Key: { PK: productKeys.pk(row.slug), SK: productKeys.sk() },
            UpdateExpression: "SET categorySlug = :category, GSI1PK = :gsi1pk, tags = :tags, updatedAt = :now",
            ExpressionAttributeValues: {
              ":category": row.categorySlug,
              ":gsi1pk": productKeys.gsi1pk(row.categorySlug),
              ":tags": [...new Set(nextTags)],
              ":now": ts,
            },
          })
        );
      }
      continue;
    }
    await ddb.send(new PutCommand({ TableName: PRODUCTS_TABLE, Item: item }));
  }
  console.log(DRY_RUN ? "Dry run only." : "Orange County occasion import finished.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
