"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import type { CoreRoute } from "@/content/types";

type Props = {
  title: string;
  routes: CoreRoute[];
  locale: "zh" | "en";
  scheduleHref: string;
  scheduleLabel: string;
};

/** Shenzhen origin — southern China coast (user-marked). viewBox 0–100 × 0–56 */
const CHINA = { x: 74.2, y: 27.0 };

function arcPath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const midX = (from.x + to.x) / 2;
  const midY =
    Math.min(from.y, to.y) - Math.max(6, Math.abs(from.x - to.x) * 0.18);
  return `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;
}

function RoutePanel({
  routes,
  active,
  locale,
  onSelect,
  className,
  compact,
}: {
  routes: CoreRoute[];
  active: CoreRoute | undefined;
  locale: "zh" | "en";
  onSelect: (id: string) => void;
  className?: string;
  compact?: boolean;
}) {
  return (
    <aside className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ulogix-red)]">
        {locale === "zh" ? "航线详情" : "Route detail"}
      </p>
      {active ? (
        <>
          <h3
            className={`mt-2 font-[family-name:var(--font-display)] font-bold text-white ${
              compact ? "text-xl" : "mt-3 text-xl sm:text-2xl md:text-3xl"
            }`}
          >
            {active.destination}
          </h3>
          <p className="mt-1.5 text-sm text-white/75">
            {active.origin} → {active.destination}
          </p>
          <p
            className={`mt-2 text-sm leading-relaxed text-white/85 ${
              compact ? "line-clamp-3" : "md:mt-4 md:text-[15px]"
            }`}
          >
            {active.summary}
          </p>
          <div className={`mt-3 flex flex-wrap gap-2 ${compact ? "" : "md:mt-5"}`}>
            {active.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </>
      ) : null}

      <ul
        className={`mt-4 grid gap-2 ${
          compact
            ? "grid-cols-2"
            : "mt-6 grid-cols-1 sm:grid-cols-2 md:mt-8 md:grid-cols-1 md:gap-2.5"
        }`}
      >
        {routes.map((route) => {
          const on = route.id === active?.id;
          return (
            <li key={route.id}>
              <button
                type="button"
                onMouseEnter={() => onSelect(route.id)}
                onFocus={() => onSelect(route.id)}
                onClick={() => onSelect(route.id)}
                className={`flex w-full items-center justify-between gap-2 border text-left transition duration-300 ${
                  compact
                    ? "flex-col items-start gap-0.5 px-2.5 py-2 text-xs"
                    : "gap-3 px-3 py-2.5 text-sm sm:px-3.5 sm:py-3 sm:text-[15px]"
                } ${
                  on
                    ? "border-[var(--ulogix-red)] bg-[var(--ulogix-red)]/20 text-white shadow-[0_0_18px_rgba(225,29,46,0.28)]"
                    : "border-white/15 bg-white/[0.04] text-white/90 hover:border-white/35 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="font-semibold tracking-wide">
                  {route.destination}
                </span>
                <span
                  className={`${compact ? "text-[10px]" : "shrink-0 text-xs"} ${
                    on ? "text-white/70" : "text-white/55"
                  }`}
                >
                  {route.origin}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export function RoutesMap({
  title,
  routes,
  locale,
  scheduleHref,
  scheduleLabel,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const [activeId, setActiveId] = useState(routes[0]?.id ?? "");
  const active = routes.find((r) => r.id === activeId) ?? routes[0];

  const panelClass =
    "rounded-lg border border-white/15 bg-white/[0.07] p-4 shadow-[0_0_40px_rgba(0,0,0,0.25)] backdrop-blur-md sm:p-5 md:p-7";

  return (
    <section className="relative w-full overflow-hidden bg-[#0f1e2e]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-[var(--ulogix-gray)] to-transparent md:h-20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[var(--ulogix-gray)] to-transparent md:h-20" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 md:px-6 md:pt-20">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white md:text-4xl">
          {title}
        </h2>
      </div>

      {/* Map first on mobile — full width, no overlay covering the chart */}
      <div className="relative z-10 mx-auto mt-4 w-full max-w-[1400px] px-0 md:mt-8 md:px-4">
        <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[100/56]">
          <Image
            src="/images/map.jpg"
            alt=""
            fill
            className="object-contain object-center"
            sizes="100vw"
            priority
          />

          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,34,0.28)_0%,rgba(7,20,34,0.08)_40%,rgba(7,20,34,0.22)_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(7,20,34,0.18)_100%)]" />

          {/* Desktop only: glass panel on map */}
          <RoutePanel
            routes={routes}
            active={active}
            locale={locale}
            onSelect={setActiveId}
            className={`absolute left-4 top-4 z-30 hidden w-[360px] md:block ${panelClass}`}
          />

          <svg
            viewBox="0 0 100 56"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={title}
          >
            <defs>
              <linearGradient id={`${uid}-glow`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e11d2e" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#ff6b75" stopOpacity="1" />
                <stop offset="100%" stopColor="#e11d2e" stopOpacity="0.25" />
              </linearGradient>
              <filter id={`${uid}-soft`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="0.55" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id={`${uid}-dot`}>
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="40%" stopColor="#ffb3b8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#e11d2e" stopOpacity="0" />
              </radialGradient>
            </defs>

            {routes.map((route, index) => {
              const isActive = route.id === active?.id;
              const from = route.from;
              const d = arcPath(from, route.to);
              return (
                <g key={route.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={`url(#${uid}-glow)`}
                    strokeWidth={isActive ? 0.9 : 0.5}
                    strokeLinecap="round"
                    opacity={isActive ? 1 : 0.45}
                    filter={isActive ? `url(#${uid}-soft)` : undefined}
                    className="cursor-pointer transition-all duration-300"
                    onMouseEnter={() => setActiveId(route.id)}
                    onClick={() => setActiveId(route.id)}
                  />

                  {(isActive ? [0, 1.2, 2.4] : [0]).map((delay) => (
                    <circle
                      key={`${route.id}-p-${delay}`}
                      r={isActive ? 1.15 : 0.65}
                      fill={`url(#${uid}-dot)`}
                      opacity={isActive ? 1 : 0.55}
                      filter={`url(#${uid}-soft)`}
                      className="pointer-events-none"
                    >
                      <animateMotion
                        dur={`${3.8 + index * 0.2}s`}
                        begin={`${delay}s`}
                        repeatCount="indefinite"
                        path={d}
                      />
                    </circle>
                  ))}

                  <circle
                    cx={route.to.x}
                    cy={route.to.y}
                    r={isActive ? 1.4 : 1.05}
                    fill={isActive ? "#e11d2e" : "rgba(255,255,255,0.8)"}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveId(route.id)}
                    onClick={() => setActiveId(route.id)}
                  />
                  <circle
                    cx={route.to.x}
                    cy={route.to.y}
                    r={isActive ? 2.6 : 1.9}
                    fill="none"
                    stroke={
                      isActive
                        ? "rgba(225,29,46,0.55)"
                        : "rgba(255,255,255,0.25)"
                    }
                    strokeWidth="0.25"
                    className="pointer-events-none"
                  />
                </g>
              );
            })}

            <circle cx={CHINA.x} cy={CHINA.y} r="1.55" fill="#fff" />
            <circle
              cx={CHINA.x}
              cy={CHINA.y}
              r="3.1"
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="0.28"
            />
            <text
              x={CHINA.x + 3.2}
              y={CHINA.y + 0.7}
              fill="rgba(255,255,255,0.95)"
              fontSize="2.5"
              fontFamily="system-ui, sans-serif"
            >
              {locale === "zh" ? "中国" : "China"}
            </text>
          </svg>

          <Link
            href={scheduleHref}
            className="group absolute bottom-2 right-2 z-30 inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-wide text-white transition-transform duration-300 hover:-translate-y-1 sm:bottom-3 sm:right-3 sm:gap-3 sm:text-sm md:bottom-5 md:right-5 md:text-base"
          >
            {scheduleLabel}
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[var(--ulogix-red)] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[var(--ulogix-deep)] md:h-8 md:w-8">
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile / tablet: compact panel under the full map */}
      <div className="relative z-10 mx-auto mt-4 max-w-6xl px-4 pb-12 md:hidden">
        <RoutePanel
          routes={routes}
          active={active}
          locale={locale}
          onSelect={setActiveId}
          compact
          className={panelClass}
        />
      </div>

      <div className="hidden pb-20 md:block" aria-hidden />
    </section>
  );
}
