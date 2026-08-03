import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/MediaFrame";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const a = dict.about;

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--iris-navy)] text-white">
        <div className="absolute inset-0 opacity-30">
          <MediaFrame src="/images/Pic5.png" alt="" className="absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold md:text-5xl">
            {a.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
            {a.intro}
          </p>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <h2 className="section-title">{a.coreTitle}</h2>
        <p className="section-lead">{a.coreBody}</p>
        <ul className="mt-8 space-y-3">
          {a.corePoints.map((point) => (
            <li
              key={point}
              className="rounded-lg bg-white px-4 py-3 text-sm leading-relaxed text-[var(--iris-ink)] ring-1 ring-[var(--iris-navy)]/8"
            >
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[var(--iris-mist)]">
        <div className="section-pad mx-auto max-w-6xl">
          <h2 className="section-title">{a.emergingTitle}</h2>
          <p className="section-lead">{a.emergingBody}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {a.emergingPoints.map((point) => (
              <li
                key={point}
                className="rounded-lg bg-white px-4 py-4 text-sm text-[var(--iris-ink)] ring-1 ring-[var(--iris-navy)]/8"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <h2 className="section-title">{a.moreTitle}</h2>
        <p className="section-lead max-w-3xl">{a.moreBody}</p>
      </section>
    </>
  );
}
