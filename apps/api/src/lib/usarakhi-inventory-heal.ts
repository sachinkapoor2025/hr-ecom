import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import {
  RAKHI_RESTOCK_QUANTITY,
  RAKHI_SEASON_PAUSED_TAG,
  USARAKHI_STOREFRONT_PAUSED,
  isForceOutOfStockSlug,
  isRakhiPrimaryProduct,
  productKeys,
  type Product,
} from "@hr-ecom/shared";
import { docClient, PRODUCTS_TABLE, now } from "./db";

/** Tag added by scripts/oos-all-usarakhi-products.ts during the peak-season pause. */
export const USARAKHI_OOS_PAUSE_TAG = "usarakhi-oos-2026-08-24";

/** Rakhi SKUs sitting at 0 get the restock quantity. Force-sold-out SKUs stay at 0. */
export function shouldHealUsarakhiInventory(
  product: Pick<
    Product,
    "slug" | "name" | "tags" | "published" | "inventory" | "categorySlug" | "additionalCategorySlugs"
  >
): boolean {
  if (USARAKHI_STOREFRONT_PAUSED) return false;
  if (product.published === false) return false;
  if ((product.inventory ?? 0) > 0) return false;
  const slug = product.slug?.trim();
  if (!slug || isForceOutOfStockSlug(slug)) return false;
  return isRakhiPrimaryProduct(product);
}

function recordedInventory(_slug: string): number {
  return RAKHI_RESTOCK_QUANTITY;
}

export async function healUsarakhiInventoryIfNeeded(product: Product): Promise<Product> {
  if (!shouldHealUsarakhiInventory(product)) return product;
  const inventory = recordedInventory(product.slug);
  if (inventory == null) return product;

  const nextTags = (product.tags ?? []).filter(
    (t) => t !== USARAKHI_OOS_PAUSE_TAG && t !== RAKHI_SEASON_PAUSED_TAG
  );
  const ts = now();

  await docClient.send(
    new UpdateCommand({
      TableName: PRODUCTS_TABLE,
      Key: { PK: productKeys.pk(product.slug), SK: productKeys.sk() },
      UpdateExpression: "SET inventory = :inv, tags = :tags, updatedAt = :now",
      ExpressionAttributeValues: {
        ":inv": inventory,
        ":tags": nextTags,
        ":now": ts,
      },
    })
  );

  return { ...product, inventory, tags: nextTags, updatedAt: ts };
}

let bulkHealInFlight: Promise<void> | null = null;

/** Restore all paused UsaRakhi SKUs in one pass (idempotent after tags are cleared). */
export async function healAllPausedUsarakhiProducts(products: Product[]): Promise<Product[]> {
  if (USARAKHI_STOREFRONT_PAUSED) return products;

  const toHeal = products.filter(
    (product) => shouldHealUsarakhiInventory(product) && recordedInventory(product.slug) != null
  );
  if (toHeal.length === 0) return products;

  if (!bulkHealInFlight) {
    bulkHealInFlight = (async () => {
      for (let i = 0; i < toHeal.length; i += 25) {
        const chunk = toHeal.slice(i, i + 25);
        await Promise.all(chunk.map((product) => healUsarakhiInventoryIfNeeded(product)));
      }
      console.log(`Restored inventory for ${toHeal.length} UsaRakhi products after OOS pause`);
    })().finally(() => {
      bulkHealInFlight = null;
    });
  }

  await bulkHealInFlight;

  const healed = new Map(
    toHeal.map((product) => [product.slug, recordedInventory(product.slug) as number])
  );
  return products.map((product) => {
    const inventory = healed.get(product.slug);
    if (inventory == null) return product;
    return {
      ...product,
      inventory,
      tags: (product.tags ?? []).filter(
        (tag) => tag !== USARAKHI_OOS_PAUSE_TAG && tag !== RAKHI_SEASON_PAUSED_TAG
      ),
    };
  });
}
