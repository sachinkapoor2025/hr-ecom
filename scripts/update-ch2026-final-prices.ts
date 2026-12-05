/**
 * Set selling prices from the catalogue Final Price column.
 * Christmas & New Year 2027 (10 products) and the flower sheet that has a
 * Final Price (15 products). Does not change names, images, or vendor cost.
 *
 *   ENVIRONMENT=prod npx tsx scripts/update-ch2026-final-prices.ts
 */
import { readFileSync } from "fs";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { productKeys } from "@hr-ecom/shared";

const PRICES: Record<string, number> = {
  "christmas-cottage-charm-ch2026-01": 139,
  "crimson-christmas-ch2026-02": 109,
  "candy-cane-christmas-garden-ch2026-03": 149,
  "merry-strawberry-chocolate-box-ch2026-04": 149,
  "the-holiday-dessert-tower-ch2026-05": 139,
  "the-holiday-sweet-collection-ch2026-06": 149,
  "the-christmas-cozy-treats-basket-ch2026-07": 149,
  "christmas-treat-delight-15-pieces-ch2026-08": 129,
  "peppermint-striped-stargazer-lilies-ch2026-09": 129,
  "red-velvet-christmas-blooms-ch2026-10": 139,
  "luxury-bloom-vase-hamper-not-real-tfff2601": 77,
  "sweet-moments-bouquet-tfff2602": 75,
  "blush-and-bloom-bouquet-tfff2603": 66,
  "blush-and-daisy-bouquet-tfff2604": 75,
  "pink-love-bouquet-tfff2605": 75,
  "summer-sunshine-tfff2612": 75,
  "love-in-full-bloom-tfff2613": 75,
  "pink-and-purple-elegance-tfff2614": 67,
  "regal-petals-tfff2615": 84,
  "pink-pearl-blooms-tfff2616": 85,
  "love-bloom-and-chocolate-tfff2617": 115,
  "golden-sunset-blooms-tfff2618": 85,
  "color-splash-bouquet-tfff2619": 52,
  "sunset-harvest-bouquet-tfff2620": 75,
  "bright-smile-bouquet-tfff2621": 86,
};

async function main() {
  const ENV = process.env.ENVIRONMENT ?? "prod";
  const TABLE = process.env.PRODUCTS_TABLE ?? `hr-ecom-products-${ENV}`;
  const REGION = process.env.AWS_DEFAULT_REGION ?? process.env.AWS_REGION ?? "us-east-1";
  const doc = DynamoDBDocumentClient.from(new DynamoDBClient({ region: REGION }));

  const catalog = JSON.parse(
    readFileSync(new URL("../apps/api/src/data/orange-county-occasion-products.json", import.meta.url), "utf8")
  ) as { products: Array<Record<string, unknown>> };
  const bySlug = new Map(catalog.products.map((product) => [String(product.slug), product]));

  console.log(`Updating ${Object.keys(PRICES).length} catalogue selling prices in ${TABLE}`);

  let missing = 0;
  for (const [slug, price] of Object.entries(PRICES)) {
    const key = { PK: productKeys.pk(slug), SK: productKeys.sk() };
    const existing = await doc.send(new GetCommand({ TableName: TABLE, Key: key }));
    if (!existing.Item) {
      const bundled = bySlug.get(slug);
      if (!bundled) {
        missing += 1;
        console.error(`NOT FOUND: ${slug}`);
        continue;
      }
      const ts = new Date().toISOString();
      await doc.send(
        new PutCommand({
          TableName: TABLE,
          Item: {
            ...bundled,
            price,
            PK: key.PK,
            SK: key.SK,
            GSI1PK: productKeys.gsi1pk(String(bundled.categorySlug)),
            GSI1SK: productKeys.gsi1sk(slug),
            createdAt: ts,
            updatedAt: ts,
          },
        })
      );
      console.log(`CREATED ${bundled.sku} ${bundled.name}: ${price}`);
      continue;
    }

    await doc.send(
      new UpdateCommand({
        TableName: TABLE,
        Key: key,
        UpdateExpression: "SET #price = :price, #updatedAt = :now REMOVE #compareAtPrice",
        ExpressionAttributeNames: {
          "#price": "price",
          "#updatedAt": "updatedAt",
          "#compareAtPrice": "compareAtPrice",
        },
        ExpressionAttributeValues: {
          ":price": price,
          ":now": new Date().toISOString(),
        },
      })
    );

    console.log(`OK ${existing.Item.sku ?? slug} ${existing.Item.name}: ${existing.Item.price} → ${price}`);
  }

  if (missing > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
