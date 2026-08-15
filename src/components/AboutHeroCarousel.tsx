"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type Props = {
  slides: string[];
  locale: "zh" | "en";
};

const DWELL_MS = 4500;
const FADE_MS = 700;

export function AboutHeroCarousel({ slides, locale }: Props) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const goTo = useCallback(
    (next: number) => {
      if (slides.length === 0) return;
      setIndex((next + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    if (slides.length < 2) return;
    const id = window.setInterval(() => goTo(index + 1), DWELL_MS);
    return () => window.clearInterval(id);
  }, [goTo, index, slides.length]);

  if (slides.length === 0) {
    return (
      <div className="flex h-full items-center justify-center bg-[var(--ulogix-gray)] text-sm text-[var(--ulogix-muted)]">
        Image placeholder
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--ulogix-deep)]">
      {slides.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0"
          style={{
            opacity: i === index ? 1 : 0,
            transition: ready ? `opacity ${FADE_MS}ms ease` : "none",
          }}
          aria-hidden={i !== index}
        >
          <Image
            src={src}
            alt={
              locale === "zh"
                ? `品牌概述配图 ${i + 1}`
                : `Brand overview image ${i + 1}`
            }
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={i === 0}
          />
        </div>
      ))}

      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition ${
                i === index ? "w-6 bg-[var(--ulogix-red)]" : "w-1.5 bg-white/55"
              }`}
              aria-label={
                locale === "zh" ? `切换到第 ${i + 1} 张` : `Go to slide ${i + 1}`
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
