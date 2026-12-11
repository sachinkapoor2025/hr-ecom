"use client";

import { useCallback, useEffect, useState } from "react";
import { isDeliveryDateTier, type DeliveryDateTier } from "@hr-ecom/shared";

const STORAGE_KEY = "hr_ecom_delivery_speed";
const DEFAULT_TIER: DeliveryDateTier = "within_5_days";

export function readDeliverySpeed(): DeliveryDateTier {
  if (typeof window === "undefined") return DEFAULT_TIER;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw && isDeliveryDateTier(raw) && raw !== "later") return raw;
  } catch {
    /* private mode / blocked storage */
  }
  return DEFAULT_TIER;
}

export function writeDeliverySpeed(tier: DeliveryDateTier) {
  try {
    sessionStorage.setItem(STORAGE_KEY, tier);
  } catch {
    /* ignore */
  }
}

/** Cart and checkout share the delivery speed chosen on the checkout page. */
export function useDeliverySpeed(): [DeliveryDateTier, (tier: DeliveryDateTier) => void] {
  const [tier, setTier] = useState<DeliveryDateTier>(DEFAULT_TIER);

  useEffect(() => {
    setTier(readDeliverySpeed());
  }, []);

  const setDeliverySpeed = useCallback((next: DeliveryDateTier) => {
    setTier(next);
    writeDeliverySpeed(next);
  }, []);

  return [tier, setDeliverySpeed];
}
