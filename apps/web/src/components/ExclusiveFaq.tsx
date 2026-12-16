"use client";

import { useState, type ReactNode } from "react";

export function ExclusiveFaq({
  items,
}: {
  items: readonly { q: string; a: ReactNode }[];
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mt-4 space-y-3">
      {items.map((faq, index) => {
        const expanded = open === index;
        return (
          <div key={faq.q} className="rounded-lg border border-slate-200 bg-white p-5">
            <button
              type="button"
              className="flex w-full cursor-pointer items-start justify-between gap-4 text-left font-semibold text-primary"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span className="m-0 text-base font-bold text-primary">{faq.q}</span>
              <span
                className={`shrink-0 text-xl leading-none text-slate-400 transition-transform ${expanded ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>
            {expanded ? <div className="mt-3 leading-relaxed text-slate-600">{faq.a}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
