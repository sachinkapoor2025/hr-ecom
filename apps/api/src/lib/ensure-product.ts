/**
 * Resolve a product for storefront/cart: DynamoDB first, then auto-create from
 * bundled catalogs when the row is missing. Existing rows are not overwritten.
 * Festival 2026 is last because those slugs are not in the older catalogs.
 */
import { ensureBlossompotProductInDb } from "./blossompot-catalog";
import { ensureOrangeCountyProductInDb } from "./orange-county-catalog";
import { ensureOrangeCountyOccasionProductInDb } from "./orange-county-occasion-catalog";
import { ensureUsarakhiCatalogProductInDb } from "./usarakhi-catalog";
import { ensureMiniRakhiComboInDb } from "./mini-rakhi-combos";
import { ensureFestivalProductInDb } from "./festival-catalog";

export async function ensureProductInDb(slug: string): Promise<Record<string, unknown> | null> {
  const fromBlossompot = await ensureBlossompotProductInDb(slug);
  if (fromBlossompot) return fromBlossompot;
  const fromOccasion = await ensureOrangeCountyOccasionProductInDb(slug);
  if (fromOccasion) return fromOccasion;
  const fromOc = await ensureOrangeCountyProductInDb(slug);
  if (fromOc) return fromOc;
  const fromCombo = await ensureMiniRakhiComboInDb(slug);
  if (fromCombo) return fromCombo;
  const fromUsa = await ensureUsarakhiCatalogProductInDb(slug);
  if (fromUsa) return fromUsa;
  return ensureFestivalProductInDb(slug);
}
