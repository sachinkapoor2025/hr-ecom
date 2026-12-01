"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StayUpdatedPrompt } from "@/components/StayUpdatedPrompt";
import { PRICES_DROPPED_STRIP } from "@/lib/prices-dropped-copy";

type Variant = "banner" | "inline";

export function PricesDroppedStrip({ variant = "banner" }: { variant?: Variant }) {
  const pathname = usePathname();

  if (variant === "banner" && (pathname.startsWith("/admin") || pathname === "/")) return null;

  if (variant === "inline") {
    return <p className="text-sm text-slate-700">{PRICES_DROPPED_STRIP}</p>;
  }

  return (
    <div className="bg-gradient-to-r from-primary to-nav text-white px-3 sm:px-4 py-2.5 text-sm">
      <div className="relative max-w-7xl mx-auto flex flex-col items-center justify-center gap-0.5 min-h-[1.75rem] px-2 sm:px-28">
        <p className="text-center text-[12px] sm:text-sm leading-snug">
          <span className="font-bold">{PRICES_DROPPED_STRIP}</span>
        </p>
        <Link
          href="/products"
          className="whitespace-nowrap text-[12px] sm:text-sm underline underline-offset-2 hover:text-white/90"
        >
          Place your order now
        </Link>
        <div className="absolute inset-y-0 right-0 hidden items-center sm:flex">
          <StayUpdatedPrompt />
        </div>
      </div>
    </div>
  );
}
