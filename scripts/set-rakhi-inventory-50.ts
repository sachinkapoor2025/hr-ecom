/**
 * Set Rakhi products that are at quantity 0 to 50 and clear the season-pause tags.
 * Leaves force-sold-out SKUs at 0. Does not lower products that already have stock.
 *
 *   DRY_RUN=1 ENVIRONMENT=prod npx tsx scripts/set-rakhi-inventory-50.ts
 *   ENVIRONMENT=prod npx tsx scripts/set-rakhi-inventory-50.ts
 */
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import {
  RAKHI_RESTOCK_QUANTITY,
  RAKHI_SEASON_PAUSED_TAG,
  isForceOutOfStockSlug,
  isRakhiPrimaryProduct,
  productKeys,
} from "@hr-ecom/shared";

const ENV = process.env.ENVIRONMENT ?? "prod";
const TABLE = process.env.PRODUCTS_TABLE ?? `hr-ecom-products-${ENV}`;
const REGION = process.env.AWS_DEFAULT_REGION ?? process.env.AWS_REGION ?? "us-east-1";
const DRY_RUN = process.env.DRY_RUN === "1" || process.env.DRY_RUN === "true";
const TARGET = Math.max(
  1,
  Number.parseInt(process.env.INVENTORY ?? String(RAKHI_RESTOCK_QUANTITY), 10) || RAKHI_RESTOCK_QUANTITY
);
const PAUSE_TAGS = new Set<string>([RAKHI_SEASON_PAUSED_TAG, "usarakhi-oos-2026-08-24"]);

type ProductRow = {
  slug?: string;
  name?: string;
  inventory?: number;
  published?: boolean;
  categorySlug?: string;
  additionalCategorySlugs?: string[];
  tags?: string[];
  PK?: string;
  SK?: string;
};

async function main() {
  const doc = DynamoDBDocumentClient.from(new DynamoDBClient({ region: REGION }));
  const ts = new Date().toISOString();
  console.log(`Table=${TABLE} DRY_RUN=${DRY_RUN} target=${TARGET}`);

  const items: ProductRow[] = [];
  let ExclusiveStartKey: Record<string, unknown> | undefined;
  do {
    const result = await doc.send(new ScanCommand({ TableName: TABLE, ExclusiveStartKey }));
    for (const item of result.Items ?? []) {
      if (item.SK === "META" && typeof item.slug === "string") items.push(item as ProductRow);
    }
    ExclusiveStartKey = result.LastEvaluatedKey as Record<string, unknown> | undefined;
  } while (ExclusiveStartKey);

  let updated = 0;
  let skippedInStock = 0;
  let skippedNotRakhi = 0;
  let skippedForceOos = 0;
  let skippedUnpublished = 0;

  for (const product of items) {
    const slug = product.slug ?? "";
    if (!isRakhiPrimaryProduct(product)) {
      skippedNotRakhi += 1;
      continue;
    }
    if (product.published === false) {
      skippedUnpublished += 1;
      continue;
    }
    if (isForceOutOfStockSlug(slug)) {
      skippedForceOos += 1;
      continue;
    }
    if ((product.inventory ?? 0) > 0) {
      skippedInStock += 1;
      continue;
    }

    const tags = (product.tags ?? []).filter((tag) => !PAUSE_TAGS.has(tag));
    console.log(`${DRY_RUN ? "WOULD SET" : "SET"} ${slug} 0 → ${TARGET}`);
    if (!DRY_RUN) {
      await doc.send(
        new UpdateCommand({
          TableName: TABLE,
          Key: { PK: product.PK ?? productKeys.pk(slug), SK: product.SK ?? productKeys.sk() },
          UpdateExpression: "SET inventory = :inv, tags = :tags, updatedAt = :now",
          ExpressionAttributeValues: {
            ":inv": TARGET,
            ":tags": tags,
            ":now": ts,
          },
        })
      );
    }
    updated += 1;
  }

  console.log(
    JSON.stringify(
      { updated, skippedInStock, skippedNotRakhi, skippedForceOos, skippedUnpublished, scanned: items.length },
      null,
      2
    )
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
