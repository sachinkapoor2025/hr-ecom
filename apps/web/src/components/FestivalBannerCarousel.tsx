"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type FestivalBanner = {
  id: string;
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  imageSrc?: string;
  imageAlt: string;
};

export function FestivalBannerCarousel({ banners }: { banners: readonly FestivalBanner[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (next: number) => {
      if (banners.length === 0) return;
      setIndex(((next % banners.length) + banners.length) % banners.length);
    },
    [banners.length]
  );

  useEffect(() => {
    if (banners.length <= 1 || paused) return;
    const timer = setInterval(() => goTo(index + 1), 6500);
    return () => clearInterval(timer);
  }, [banners.length, goTo, index, paused]);

  const banner = banners[index];
  if (!banner) return null;

  return (
    <section
      className="bg-[#f6f3ee]"
      aria-label="Seasonal gifts"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 py-5 sm:py-7">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:gap-10 lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a3412]">{banner.eyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#183a68] sm:text-4xl lg:text-5xl">
                {banner.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{banner.description}</p>
              <Link
                href={banner.href}
                className="mt-6 inline-flex items-center rounded-full bg-[#183a68] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#102848]"
              >
                {banner.cta}
              </Link>
            </div>
            <Link href={banner.href} className="relative mx-auto block aspect-square w-full max-w-md overflow-hidden rounded-2xl bg-[#f6f3ee]">
              {banner.imageSrc ? (
                <Image
                  src={banner.imageSrc}
                  alt={banner.imageAlt}
                  fill
                  priority={index === 0}
                  className="object-contain p-4"
                  sizes="(min-width: 1024px) 420px, 90vw"
                />
              ) : null}
            </Link>
          </div>
        </div>
        {banners.length > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Festival banners">
            {banners.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={item.title}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-[#183a68]" : "w-2 bg-slate-300 hover:bg-slate-400"}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
