"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { localePath } from "@/lib/i18n";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

const TRANSITION_MS = 1200;
const DWELL_MS = 7500;

/**
 * All slides stay mounted. Opacity crossfades in place so Ken Burns scale
 * is never reset while a slide is still visible (that caused the flash/jump).
 */
export function HeroSlider({ locale, dict }: Props) {
  const slides = dict.home.heroSlides;
  const [index, setIndex] = useState(0);
  /** Slides that still run Ken Burns (active + fading-out) */
  const [zooming, setZooming] = useState<Set<number>>(() => new Set([0]));
  const [copyKey, setCopyKey] = useState(0);
  /** Enable opacity transition only after mount to avoid first-paint flicker */
  const [ready, setReady] = useState(false);
  const lock = useRef(false);
  const indexRef = useRef(0);
  const clearZoomTimer = useRef<number | null>(null);

  useEffect(() => {
    setReady(true);
  }, []);

  const goTo = useCallback(
    (next: number) => {
      if (lock.current || next === indexRef.current || slides.length < 2) return;
      lock.current = true;

      const from = indexRef.current;
      indexRef.current = next;
      setIndex(next);
      setCopyKey((k) => k + 1);
      // Keep Ken Burns on the outgoing slide until it has fully faded out
      setZooming(new Set([from, next]));

      if (clearZoomTimer.current) window.clearTimeout(clearZoomTimer.current);
      clearZoomTimer.current = window.setTimeout(() => {
        setZooming(new Set([next]));
        lock.current = false;
      }, TRANSITION_MS);
    },
    [slides.length],
  );

  const go = useCallback(
    (dir: 1 | -1) => {
      const cur = indexRef.current;
      goTo((cur + dir + slides.length) % slides.length);
    },
    [goTo, slides.length],
  );

  useEffect(() => {
    if (slides.length < 2) return;
    const id = window.setInterval(() => go(1), DWELL_MS);
    return () => window.clearInterval(id);
  }, [go, slides.length]);

  useEffect(() => {
    return () => {
      if (clearZoomTimer.current) window.clearTimeout(clearZoomTimer.current);
    };
  }, []);

  const current = slides[index];

  return (
    <section
      id="home-hero"
      className="relative flex h-[100svh] min-h-[100vh] w-full items-center overflow-hidden bg-[#0f172a] text-white"
    >
      <div className="absolute inset-0 z-[1] overflow-hidden">
        {slides.map((slide, i) => {
          const active = i === index;
          const keepZoom = zooming.has(i);
          return (
            <div
              key={slide.src}
              className="hero-bg absolute inset-0"
              style={{
                opacity: active ? 1 : 0,
                zIndex: active ? 2 : 1,
                transition: ready
                  ? `opacity ${TRANSITION_MS}ms ease-in-out`
                  : "none",
              }}
              aria-hidden={!active}
            >
              <div
                className={`hero-ken absolute inset-0 ${
                  keepZoom ? "hero-ken-active" : ""
                }`}
              >
                <Image
                  src={slide.src}
                  alt={active ? slide.alt : ""}
                  fill
                  priority={i === 0}
                  className="object-cover object-center"
                  sizes="100vw"
                  quality={75}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(to right, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.5) 45%, rgba(15, 23, 42, 0) 100%)",
        }}
      />

      <div className="relative z-10 flex h-full w-full items-center overflow-hidden pt-[120px] pb-16">
        <div
          key={`copy-${copyKey}`}
          className="hero-copy-rail w-full max-w-[1200px] px-4 md:px-6 lg:px-10 xl:pl-[max(1.5rem,calc((100vw-1200px)/2+1.5rem))]"
        >
          <h1 className="hero-stagger hero-stagger-1 mb-4 max-w-4xl font-[family-name:var(--font-display)] text-3xl font-extrabold uppercase tracking-tight text-white drop-shadow-lg sm:text-4xl md:text-6xl">
            {current.title}
          </h1>

          <p className="hero-stagger hero-stagger-2 mb-6 max-w-2xl text-lg font-medium leading-relaxed text-slate-100/90 drop-shadow-md md:text-xl">
            {current.subtitle}
          </p>

          <div className="hero-stagger hero-stagger-3 mb-8 flex flex-wrap items-center gap-3">
            {current.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-md transition-all hover:bg-white/15 md:text-sm"
              >
                <span className="text-red-500" aria-hidden>
                  ✦
                </span>
                {tag}
              </span>
            ))}
          </div>

          <div className="hero-stagger hero-stagger-4">
            <Link
              href={localePath(locale, "about")}
              className="hero-cta-btn inline-flex px-8 py-4 text-sm font-bold uppercase tracking-wide text-white"
            >
              {dict.cta.secondary}
            </Link>
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            className="hero-nav-btn absolute left-4 top-1/2 z-20 md:left-8"
            aria-label="Previous"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M15 6L9 12L15 18" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="hero-nav-btn absolute right-4 top-1/2 z-20 md:right-8"
            aria-label="Next"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M9 6L15 12L9 18" />
            </svg>
          </button>
          <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 gap-2.5">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-[var(--hero-cta)]" : "w-2.5 bg-white/55"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
