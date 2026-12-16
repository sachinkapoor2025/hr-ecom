"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StayUpdatedPrompt } from "@/components/StayUpdatedPrompt";
import { PRICES_DROPPED_STRIP } from "@/lib/prices-dropped-copy";

type Variant = "banner" | "inline";

export function PricesDroppedStrip({ variant = "banner" }: { variant?: Variant }) {
  const pathname = usePathname();

  if (variant === "banner" && pathname.startsWith("/admin")) return null;

  if (variant === "inline") {
    return <p className="text-sm text-slate-700">{PRICES_DROPPED_STRIP}</p>;
  }

  return (
    <div className="bg-gradient-to-r from-primary to-nav text-white px-3 sm:px-4 py-2.5 text-sm">
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center gap-1.5 px-2 py-0.5 min-[400px]:flex-row min-[400px]:gap-3 sm:min-h-[1.75rem] sm:px-28">
        <p className="text-center text-[12px] sm:text-sm leading-snug">
          <span className="font-bold">{PRICES_DROPPED_STRIP}</span>
        </p>
        <Link
          href="/products"
          className="whitespace-nowrap text-[12px] sm:text-sm underline underline-offset-2 hover:text-white/90"
        >
          Place your order now
        </Link>
        <div className="flex items-center min-[400px]:absolute min-[400px]:inset-y-0 min-[400px]:right-0">
          <StayUpdatedPrompt />
        </div>
      </div>
    </div>
  );
}
