/**
 * Keep the live product title in line with the flower catalog.
 * The slug stays luxury-bloom-vase-hamper-not-real-tfff2601.
 *
 *   ENVIRONMENT=prod npx tsx scripts/rename-luxury-bloom.ts
 */
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { productKeys } from "@hr-ecom/shared";

const SLUG = "luxury-bloom-vase-hamper-not-real-tfff2601";
const NAME = "Luxury Bloom Vase Hamper (Artificial flower)";
const SEO_TITLE = "Luxury Bloom Vase Hamper (Artificial flower) | Orange County product";

async function main() {
  const ENV = process.env.ENVIRONMENT ?? "prod";
  const TABLE = process.env.PRODUCTS_TABLE ?? `hr-ecom-products-${ENV}`;
  const REGION = process.env.AWS_DEFAULT_REGION ?? process.env.AWS_REGION ?? "us-east-1";
  const doc = DynamoDBDocumentClient.from(new DynamoDBClient({ region: REGION }));

  await doc.send(
    new UpdateCommand({
      TableName: TABLE,
      Key: { PK: productKeys.pk(SLUG), SK: productKeys.sk() },
      UpdateExpression: "SET #name = :name, #seoTitle = :seoTitle, #updatedAt = :now",
      ExpressionAttributeNames: {
        "#name": "name",
        "#seoTitle": "seoTitle",
        "#updatedAt": "updatedAt",
      },
      ExpressionAttributeValues: {
        ":name": NAME,
        ":seoTitle": SEO_TITLE,
        ":now": new Date().toISOString(),
      },
      ConditionExpression: "attribute_exists(PK)",
    })
  );

  console.log(`OK ${SLUG}: ${NAME}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
