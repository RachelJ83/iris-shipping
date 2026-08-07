import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/MediaFrame";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary, isLocale } from "@/lib/i18n";

function SectionLabel({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <p className="text-xs font-semibold tracking-[0.22em] text-[var(--ulogix-red)]">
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
    case "nev":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path
            d="M4 14h16l-1.5-5H6L4 14Zm2 0v3m12-3v3M7 17h2m6 0h2"
            stroke="currentColor"
          />
          <path d="M11 9 9.5 12h2L10 15" stroke="currentColor" />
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
          <path d="M3 15h11V7H3v8Zm11 0h4l3 3v-5h-7v2Z" stroke="currentColor" />
          <circle cx="7" cy="17" r="1.5" fill="currentColor" />
          <circle cx="17" cy="17" r="1.5" fill="currentColor" />
        </svg>
      );
    case "lastmile":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
          <path d="M12 3v10" stroke="currentColor" />
          <path d="M8 7l4-4 4 4" stroke="currentColor" />
          <path d="M5 14h14v6H5v-6Z" stroke="currentColor" />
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
      <PageBanner title={a.title} subtitle={a.intro} imageSrc="/images/banner1.jpg" />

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
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--ulogix-gray)] ring-1 ring-black/5">
              <MediaFrame
                src={a.heroImage || undefined}
                alt={isZh ? "自营船舶与港口作业（待替换）" : "Owned vessel / port ops (placeholder)"}
                className="absolute inset-0 h-full w-full"
              />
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
                  className="border border-black/5 bg-white px-5 py-6 transition hover:border-[var(--ulogix-red)]/30"
                >
                  <span className="flex h-11 w-11 items-center justify-center bg-[var(--ulogix-deep)] text-white">
                    <AboutIcon id={item.id} />
                  </span>
                  <p className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ulogix-deep)]">
                    {item.label}
                  </p>
                </li>
              ))}
            </ul>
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
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--ulogix-muted)]">
                  {vessel.name}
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
              {a.supplyLinks.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 border border-black/5 bg-white px-5 py-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--ulogix-deep)] text-white">
                    <AboutIcon id={item.id} />
                  </span>
                  <p className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ulogix-deep)]">
                    {item.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
