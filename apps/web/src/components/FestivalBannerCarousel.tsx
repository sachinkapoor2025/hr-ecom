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
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({
    pointerId: -1,
    startX: 0,
    startScroll: 0,
    moved: false,
  });
  const suppressClick = useRef(false);
  const frame = banners[0];

  const goTo = useCallback(
    (next: number) => {
      if (banners.length === 0) return;
      const i = ((next % banners.length) + banners.length) % banners.length;
      setIndex(i);
      const node = scroller.current;
      if (node) {
        node.scrollTo({ left: i * node.clientWidth, behavior: "smooth" });
      }
    },
    [banners.length]
  );

  useEffect(() => {
    if (banners.length <= 1 || paused) return;
    const timer = setInterval(() => goTo(index + 1), 6500);
    return () => clearInterval(timer);
  }, [banners.length, goTo, index, paused]);

  if (!frame || banners.length === 0) return null;

  const endDrag = (pointerId: number) => {
    const node = scroller.current;
    const state = drag.current;
    if (state.pointerId !== pointerId) return;
    if (node?.hasPointerCapture(pointerId)) {
      node.releasePointerCapture(pointerId);
    }
    if (state.moved && node && node.clientWidth > 0) {
      const next = Math.round(node.scrollLeft / node.clientWidth);
      goTo(next);
      suppressClick.current = true;
    }
    state.pointerId = -1;
    state.moved = false;
    setPaused(false);
  };

  return (
    <section
      className="relative w-full bg-white px-4 pt-4"
      aria-roledescription="carousel"
      aria-label="Seasonal gifts"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl shadow-sm">
        <div
          ref={scroller}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain touch-pan-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={() => {
            const node = scroller.current;
            if (!node || node.clientWidth === 0) return;
            const next = Math.round(node.scrollLeft / node.clientWidth);
            if (next !== index && next >= 0 && next < banners.length) setIndex(next);
          }}
          onPointerDown={(event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            const node = scroller.current;
            if (!node) return;
            setPaused(true);
            drag.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startScroll: node.scrollLeft,
              moved: false,
            };
            node.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const state = drag.current;
            if (state.pointerId !== event.pointerId) return;
            const node = scroller.current;
            if (!node) return;
            const dx = event.clientX - state.startX;
            if (Math.abs(dx) > 8) state.moved = true;
            if (state.moved) {
              event.preventDefault();
              node.scrollLeft = state.startScroll - dx;
            }
          }}
          onPointerUp={(event) => endDrag(event.pointerId)}
          onPointerCancel={(event) => endDrag(event.pointerId)}
          onClickCapture={(event) => {
            if (!suppressClick.current) return;
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }}
        >
          {banners.map((banner, i) => (
            <Link
              key={banner.id}
              href={banner.href}
              draggable={false}
              className="relative w-full min-w-full shrink-0 snap-start overflow-hidden select-none"
              style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
            >
              <Image
                src={banner.imageSrc}
                alt={banner.imageAlt}
                fill
                priority={i === 0}
                quality={70}
                className="pointer-events-none object-cover object-[center_38%]"
                sizes="(max-width: 80rem) 100vw, 80rem"
                draggable={false}
              />
            </Link>
          ))}
        </div>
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
              className="absolute right-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-[#183a68] shadow-md sm:right-4 sm:flex sm:h-11 sm:w-11"
            >
              <span aria-hidden>›</span>
            </button>
            <div
              className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Festival banners"
            >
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
      </div>
    </section>
  );
}
