import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/MediaFrame";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function FleetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <section className="bg-[var(--iris-navy)] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold md:text-5xl">
            {dict.fleet.title}
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">{dict.fleet.subtitle}</p>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <div className="mb-10">
          <MediaFrame
            src={undefined}
            alt={raw === "zh" ? "船队照片待补充" : "Fleet photo placeholder"}
            className="aspect-[21/9] rounded-lg"
          />
          <p className="mt-2 text-center text-xs text-[var(--iris-steel)]">
            {raw === "zh"
              ? "船队实拍图稍后补充"
              : "Fleet photography to be added"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {dict.fleet.vessels.map((vessel) => (
            <article
              key={vessel.name}
              className="rounded-lg bg-white p-6 ring-1 ring-[var(--iris-navy)]/10"
            >
              <h2 className="text-xl font-semibold tracking-wide text-[var(--iris-navy)]">
                {vessel.name}
              </h2>
              <ul className="mt-4 space-y-2 border-t border-[var(--iris-navy)]/10 pt-4">
                {vessel.specs.map((spec) => (
                  <li
                    key={spec}
                    className="text-sm leading-relaxed text-[var(--iris-steel)]"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
