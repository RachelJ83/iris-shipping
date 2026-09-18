"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const SLIDES = [
  { src: "/images/fleet/ship1-v2.jpg", altZh: "自有船队航拍一", altEn: "Fleet aerial view 1" },
  { src: "/images/fleet/ship2-v3.jpg", altZh: "自有船队港口作业", altEn: "Fleet at port" },
  { src: "/images/fleet/ship3-v5.jpg", altZh: "散货船港口作业", altEn: "Bulk carrier at port" },
] as const;

type Props = {
  locale: "zh" | "en";
};

const DWELL_MS = 5000;
const FADE_MS = 700;

export function FleetGallery({ locale }: Props) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const goTo = useCallback((next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => goTo(index + 1), DWELL_MS);
    return () => window.clearInterval(id);
  }, [goTo, index]);

  return (
    <div className="relative overflow-hidden rounded-lg bg-[var(--iris-navy)] shadow-sm ring-1 ring-[var(--iris-navy)]/10">
      <div className="relative aspect-[21/9]">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0"
            style={{
              opacity: i === index ? 1 : 0,
              transition: ready ? `opacity ${FADE_MS}ms ease` : "none",
            }}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.src}
              alt={locale === "zh" ? slide.altZh : slide.altEn}
              fill
              className="object-cover"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority={i === 0}
            />
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--iris-navy)]/35 via-transparent to-transparent" />
      </div>

      <button
        type="button"
        onClick={() => goTo(index - 1)}
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-[var(--ulogix-red)] md:left-4"
        aria-label={locale === "zh" ? "上一张" : "Previous"}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
          <path d="M15 6L9 12L15 18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-[var(--ulogix-red)] md:right-4"
        aria-label={locale === "zh" ? "下一张" : "Next"}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
          <path d="M9 6L15 12L9 18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-7 bg-[var(--ulogix-red)]" : "w-2 bg-white/55 hover:bg-white/80"
            }`}
            aria-label={locale === "zh" ? `第 ${i + 1} 张` : `Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
