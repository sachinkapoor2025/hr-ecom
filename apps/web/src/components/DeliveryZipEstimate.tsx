"use client";

import { useState } from "react";

/** Confirms a US ZIP and shows the sitewide delivery window. Transit does not vary by ZIP. */
export function DeliveryZipEstimate() {
  const [zip, setZip] = useState("");
  const digits = zip.replace(/\D/g, "").slice(0, 5);
  const valid = digits.length === 5;

  return (
    <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-700">
      <label htmlFor="delivery-zip" className="font-semibold text-primary">
        Delivery ZIP code
      </label>
      <input
        id="delivery-zip"
        inputMode="numeric"
        autoComplete="postal-code"
        value={digits}
        onChange={(event) => setZip(event.target.value)}
        placeholder="ZIP code"
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
      />
      {digits.length > 0 && !valid ? (
        <p className="mt-2 text-xs text-slate-600">Enter a 5-digit US ZIP code.</p>
      ) : null}
      {valid ? (
        <p className="mt-2 text-xs leading-snug">
          We deliver to {digits}. Flowers, hampers, and other gifts take about 5 business days in transit anywhere
          in the US. Cakes use next-business-day, second-business-day, or Saturday delivery, chosen with the date. The estimate
          does not change by ZIP.
        </p>
      ) : null}
    </div>
  );
}
