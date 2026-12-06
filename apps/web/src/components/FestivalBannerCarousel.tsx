"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type FestivalBanner = {
  id: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
};

export function FestivalBannerCarousel({ banners }: { banners: readonly FestivalBanner[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const swipe = useRef<{ x: number; y: number; swiped: boolean; id: number } | null>(null);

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
      className="relative w-full touch-pan-y bg-white sm:px-6"
      aria-roledescription="carousel"
      aria-label="Seasonal gifts"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(event) => {
        if (banners.length <= 1 || !event.isPrimary) return;
        swipe.current = { x: event.clientX, y: event.clientY, swiped: false, id: event.pointerId };
        event.currentTarget.setPointerCapture(event.pointerId);
        setPaused(true);
      }}
      onPointerUp={(event) => {
        const start = swipe.current;
        setPaused(false);
        if (!start || start.id !== event.pointerId || banners.length <= 1) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
        start.swiped = true;
        goTo(dx < 0 ? index + 1 : index - 1);
      }}
      onPointerCancel={() => {
        setPaused(false);
        if (swipe.current) swipe.current.swiped = false;
      }}
      onClickCapture={(event) => {
        if (!swipe.current?.swiped) return;
        event.preventDefault();
        event.stopPropagation();
        swipe.current.swiped = false;
      }}
    >
      <Link
        href={banner.href}
        className="relative mx-auto block w-full overflow-hidden"
        style={{
          aspectRatio: `${banner.width} / ${banner.height}`,
          maxHeight: "min(26rem, 58svh)",
        }}
      >
        <Image
          src={banner.imageSrc}
          alt={banner.imageAlt}
          fill
          priority={index === 0}
          className="object-contain object-center"
          sizes="100vw"
        />
      </Link>
      {banners.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous banner"
            onClick={() => goTo(index - 1)}
            className="absolute left-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-[#183a68] shadow-md sm:left-4 sm:flex sm:h-11 sm:w-11"
          >
            <span aria-hidden>‹</span>
          </button>
          <button
            type="button"
            aria-label="Next banner"
            onClick={() => goTo(index + 1)}
            className="absolute right-14 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-[#183a68] shadow-md sm:right-16 sm:flex sm:h-11 sm:w-11"
          >
            <span aria-hidden>›</span>
          </button>
          <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2" role="tablist" aria-label="Festival banners">
            {banners.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={item.imageAlt}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full shadow-sm ring-1 ring-slate-900/25 transition-all ${i === index ? "w-8 bg-white" : "w-2 bg-white/70 hover:bg-white"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
