import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutHeroCarousel } from "@/components/AboutHeroCarousel";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildPageMetadata(raw, "about");
}

function SectionLabel({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <p className="text-base font-semibold tracking-[0.18em] text-[var(--ulogix-red)] md:text-lg">
      {index} <span className="text-[var(--ulogix-muted)]">/</span> {title}
    </p>
  );
}

function AboutIcon({ id }: { id: string }) {
  const common = "h-6 w-6 stroke-[1.5]";
  switch (id) {
    case "machinery":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path d="M4 17h16M6 17V9l4-3 2 2 4-1v10" stroke="currentColor" />
          <circle cx="8" cy="17" r="1.5" fill="currentColor" />
          <circle cx="16" cy="17" r="1.5" fill="currentColor" />
        </svg>
      );
    case "project":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path d="M4 20V8l8-4 8 4v12H4Z" stroke="currentColor" />
          <path d="M9 20v-6h6v6" stroke="currentColor" />
        </svg>
      );
    case "steel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" />
          <path d="M7 5v14M17 5v14" stroke="currentColor" />
        </svg>
      );
    case "commercial-vehicle":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path
            d="M4 14h16l-1.5-5H6L4 14Zm2 0v3m12-3v3M7 17h2m6 0h2"
            stroke="currentColor"
          />
          <path d="M8 9h8" stroke="currentColor" />
        </svg>
      );
    case "ocean":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path d="M3 16c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1" stroke="currentColor" />
          <path d="M5 15 8 8h8l3 7" stroke="currentColor" />
          <path d="M12 8V5" stroke="currentColor" />
        </svg>
      );
    case "air":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path d="M3 13 21 7l-7 14-2-6-6-2Z" stroke="currentColor" />
        </svg>
      );
    case "warehouse":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path d="M3 20V9l9-5 9 5v11H3Z" stroke="currentColor" />
          <path d="M9 20v-7h6v7" stroke="currentColor" />
        </svg>
      );
    case "customs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path d="M7 3h7l3 3v15H7V3Z" stroke="currentColor" />
          <path d="M9 10h6M9 14h6M9 18h4" stroke="currentColor" />
        </svg>
      );
    case "truck":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path
            d="M2 7.5h12.5V15H2V7.5Z"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 10h3.2L20 13v2h-5.5v-5Z"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <path d="M4.5 15v1.2M17.5 15v1.2" stroke="currentColor" />
          <circle cx="6.5" cy="17" r="1.6" stroke="currentColor" />
          <circle cx="16.5" cy="17" r="1.6" stroke="currentColor" />
        </svg>
      );
    case "lastmile":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path
            d="M12 21s6.5-5.2 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.8 12 21 12 21Z"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.5" r="2.4" stroke="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const a = dict.about;
  const isZh = raw === "zh";
  const s = Object.fromEntries(
    (a.sections ?? []).map((section) => [section.index, section]),
  );
  const s01 = s["01"];
  const s02 = s["02"];
  const s03 = s["03"];
  const s04 = s["04"];

  return (
    <>
      <PageBanner title={a.title} subtitle={a.intro} imageSrc="/images/banner-about.jpg" />

      {/* 01 — text + visual */}
      {s01 && (
        <section className="section-pad mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionLabel
                index={s01.index}
                title={isZh ? s01.titleZh : s01.titleEn}
              />
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--ulogix-deep)] md:text-3xl">
                {isZh ? s01.headlineZh : s01.headlineEn}
              </h2>
              <div className="mt-5 h-px w-16 bg-[var(--ulogix-red)]" />
              <p className="mt-6 text-base leading-relaxed text-gray-600 md:text-lg">
                {isZh ? s01.bodyZh : s01.bodyEn}
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden ring-1 ring-black/5">
              <AboutHeroCarousel slides={a.heroSlides} locale={raw} />
            </div>
          </div>
        </section>
      )}

      {/* Data counters */}
      <section className="bg-[var(--ulogix-deep)] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4 md:px-6 md:py-14">
          {a.stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-[family-name:var(--font-counter)] text-3xl font-bold tracking-tight text-white md:text-4xl">
                {stat.value}
              </p>
              <div className="mx-auto mt-3 h-0.5 w-10 bg-[var(--ulogix-red)] md:mx-0" />
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-white/65">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — routes + cargo cards */}
      {s02 && (
        <section className="bg-[var(--iris-mist)]">
          <div className="section-pad mx-auto max-w-6xl">
            <SectionLabel
              index={s02.index}
              title={isZh ? s02.titleZh : s02.titleEn}
            />
            <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--ulogix-deep)] md:text-3xl">
              {isZh ? s02.headlineZh : s02.headlineEn}
            </h2>
            <div className="mt-5 h-px w-16 bg-[var(--ulogix-red)]" />
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-600 md:text-lg">
              {isZh ? s02.bodyZh : s02.bodyEn}
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {a.cargoTypes.map((item) => (
                <li
                  key={item.id}
                  className="group relative overflow-hidden border border-black/5 px-5 py-6"
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-[var(--ulogix-deep)]/50 transition group-hover:bg-[var(--ulogix-deep)]/40" />
                  <div className="relative">
                    <span className="flex h-11 w-11 items-center justify-center bg-[var(--ulogix-red)] text-white transition-colors duration-300 group-hover:bg-[var(--ulogix-deep)]">
                      <AboutIcon id={item.id} />
                    </span>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                      {item.label}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={localePath(raw, "quote")}
                className="inline-flex items-center gap-3 border border-[var(--ulogix-red)] bg-[var(--ulogix-red)] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-[var(--ulogix-red)]"
              >
                {dict.cta.quote}
                <span aria-hidden>→</span>
              </Link>
              <Link
                href={localePath(raw, "contact")}
                className="inline-flex items-center gap-3 border border-[var(--ulogix-deep)] bg-white px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[var(--ulogix-deep)] transition hover:bg-[var(--ulogix-deep)] hover:text-white"
              >
                {dict.cta.contact}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 03 — fleet DWT cards */}
      {s03 && (
        <section className="section-pad mx-auto max-w-6xl">
          <SectionLabel
            index={s03.index}
            title={isZh ? s03.titleZh : s03.titleEn}
          />
          <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--ulogix-deep)] md:text-3xl">
            {isZh ? s03.headlineZh : s03.headlineEn}
          </h2>
          <div className="mt-5 h-px w-16 bg-[var(--ulogix-red)]" />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-600 md:text-lg">
            {isZh ? s03.bodyZh : s03.bodyEn}
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {a.fleetVessels.map((vessel) => (
              <div
                key={vessel.name}
                className="border border-black/5 bg-[var(--ulogix-gray)] px-6 py-8 md:px-8"
              >
                <p className="font-[family-name:var(--font-counter)] text-3xl font-bold tracking-tight text-[var(--ulogix-deep)] md:text-4xl">
                  {vessel.dwt}
                </p>
                <div className="mt-3 h-0.5 w-12 bg-[var(--ulogix-red)]" />
                <p className="mt-4 text-sm font-semibold tracking-wide text-[var(--ulogix-deep)]">
                  {vessel.name}
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--ulogix-muted)]">
                  {vessel.shipClass}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 04 — supply chain cards */}
      {s04 && (
        <section className="bg-[var(--iris-mist)]">
          <div className="section-pad mx-auto max-w-6xl">
            <SectionLabel
              index={s04.index}
              title={isZh ? s04.titleZh : s04.titleEn}
            />
            <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--ulogix-deep)] md:text-3xl">
              {isZh ? s04.headlineZh : s04.headlineEn}
            </h2>
            <div className="mt-5 h-px w-16 bg-[var(--ulogix-red)]" />
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-600 md:text-lg">
              {isZh ? s04.bodyZh : s04.bodyEn}
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {a.supplyLinks.map((item) => {
                const imagePos =
                  item.id === "air"
                    ? "object-[center_32%]"
                    : item.id === "ocean"
                      ? "object-[center_42%]"
                      : item.id === "truck"
                        ? "object-[center_45%]"
                        : "object-center";

                return (
                <li
                  key={item.id}
                  className={`group relative flex items-center gap-4 overflow-hidden border border-black/5 px-5 py-5 ${
                    item.image ? "bg-[var(--ulogix-deep)]" : "bg-white"
                  }`}
                >
                  {item.image && (
                    <>
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        className={`object-cover transition duration-500 group-hover:scale-105 ${imagePos}`}
                        sizes="(max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-[var(--ulogix-deep)]/50 transition group-hover:bg-[var(--ulogix-deep)]/40" />
                    </>
                  )}
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--ulogix-red)] text-white transition-colors duration-300 group-hover:bg-[var(--ulogix-deep)]">
                    <AboutIcon id={item.id} />
                  </span>
                  <p
                    className={`relative font-[family-name:var(--font-display)] text-base font-semibold ${
                      item.image ? "text-white" : "text-[var(--ulogix-deep)]"
                    }`}
                  >
                    {item.label}
                  </p>
                </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
