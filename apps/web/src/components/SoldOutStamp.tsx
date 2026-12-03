"use client";

/** Corner label, same side as the discount badge, in green. */
export function SoldOutStamp({ className = "" }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute top-2 left-2 z-[12] rounded bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-green-600 shadow-sm sm:text-xs ${className}`}
    >
      Sold out
    </span>
  );
}
