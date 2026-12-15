/**
 * Insert BlossomPot flowers, cakes, hampers, and combos that are missing from DynamoDB.
 * Existing prices, images, and stock stay. A changed category is written through.
 *
 *   DRY_RUN=1 npm run import:blossompot
 *   ENVIRONMENT=prod npm run import:blossompot
 */
import { readFileSync } from "fs";
import { join, resolve } from "path";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { categoryKeys, metaDescription, productKeys } from "@hr-ecom/shared";

const ENV = process.env.ENVIRONMENT ?? "prod";
const PRODUCTS_TABLE = process.env.PRODUCTS_TABLE ?? `hr-ecom-products-${ENV}`;
const DRY_RUN = process.env.DRY_RUN === "1" || process.env.DRY_RUN === "true";
const CATALOG_PATH = join(resolve(process.cwd()), "scripts/data/blossompot-products.json");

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

function catalogTags(tags?: string[]): string[] {
  return [...new Set([...(tags ?? []), "blossompot", "fixed-price"])];
}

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

async function main() {
  const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as { products: CatalogProduct[] };
  const rows = catalog.products ?? [];
  const slugs = new Set(rows.map((row) => row.slug));
  if (slugs.size !== rows.length) throw new Error("Duplicate slugs in BlossomPot catalog");
  console.log(`BlossomPot import: ${rows.length} products`);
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

  let inserted = 0;
  let skipped = 0;
  for (const row of rows) {
    const images = (row.images ?? []).slice(0, 4);
    console.log(`• ${row.sku ?? row.slug} $${row.price} ${row.categorySlug} images=${images.length}`);
    if (DRY_RUN) continue;
    const existing = await ddb.send(
      new GetCommand({
        TableName: PRODUCTS_TABLE,
        Key: { PK: productKeys.pk(row.slug), SK: productKeys.sk() },
      })
    );
    if (existing.Item) {
      const tags = Array.isArray(existing.Item.tags) ? (existing.Item.tags as string[]) : [];
      const ours = tags.includes("blossompot") || String(existing.Item.sku ?? "").startsWith("BP-");
      if (!ours) {
        skipped += 1;
        console.log(`skip existing ${row.slug}`);
        continue;
      }
      const inventory = typeof existing.Item.inventory === "number" ? existing.Item.inventory : 0;
      const needsStock = inventory <= 0;
      const needsTag = !tags.includes("fixed-price") || !tags.includes("blossompot");
      const needsPublish = existing.Item.published === false;
      const categoryDiffer = String(existing.Item.categorySlug ?? "") !== row.categorySlug;
      const currentImages = Array.isArray(existing.Item.images)
        ? (existing.Item.images as unknown[]).map(String)
        : [];
      const nextImages = row.categorySlug === "gift-combos" ? images : currentImages;
      const imagesDiffer =
        row.categorySlug === "gift-combos" &&
        (currentImages.length !== nextImages.length ||
          currentImages.some((url, index) => url !== nextImages[index]));
      if (!needsStock && !needsTag && !needsPublish && !imagesDiffer && !categoryDiffer) {
        skipped += 1;
        console.log(`skip existing ${row.slug}`);
        continue;
      }
      const kindTags = new Set(["flower", "cake", "hamper", "combo", "gift-combo"]);
      const nextTags = categoryDiffer
        ? catalogTags([...(row.tags ?? []), ...tags.filter((tag) => !kindTags.has(tag))])
        : catalogTags(tags.length ? tags : row.tags);
      const sets = ["inventory = :inventory", "published = :published", "tags = :tags", "updatedAt = :now"];
      const values: Record<string, unknown> = {
        ":inventory": needsStock ? (row.inventory ?? 200) : inventory,
        ":published": true,
        ":tags": nextTags,
        ":now": ts,
      };
      if (imagesDiffer) {
        sets.push("images = :images");
        values[":images"] = nextImages;
      }
      if (categoryDiffer) {
        sets.push(
          "categorySlug = :category",
          "GSI1PK = :gsi1pk",
          "description = :description",
          "seoDescription = :seoDescription"
        );
        values[":category"] = row.categorySlug;
        values[":gsi1pk"] = productKeys.gsi1pk(row.categorySlug);
        values[":description"] = row.description;
        values[":seoDescription"] = row.seoDescription ?? row.description.slice(0, 160);
      }
      await ddb.send(
        new UpdateCommand({
          TableName: PRODUCTS_TABLE,
          Key: { PK: productKeys.pk(row.slug), SK: productKeys.sk() },
          UpdateExpression: `SET ${sets.join(", ")}`,
          ExpressionAttributeValues: values,
        })
      );
      inserted += 1;
      console.log(categoryDiffer ? `updated category ${row.slug} -> ${row.categorySlug}` : `updated purchasable ${row.slug}`);
      continue;
    }
    await ddb.send(
      new PutCommand({
        TableName: PRODUCTS_TABLE,
        Item: {
          name: row.name,
          slug: row.slug,
          description: row.description,
          price: row.price,
          currency: row.currency ?? "USD",
          categorySlug: row.categorySlug,
          images,
          sku: row.sku,
          inventory: row.inventory ?? 200,
          tags: catalogTags(row.tags),
          vendorSlug: row.vendorSlug,
          vendorCost: row.vendorCost,
          seoTitle: row.seoTitle,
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
        },
      })
    );
    inserted += 1;
  }
  console.log(DRY_RUN ? "Dry run only." : `Inserted ${inserted}. Skipped ${skipped} existing rows.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
