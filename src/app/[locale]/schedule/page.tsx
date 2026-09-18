import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getScheduleAreas } from "@/lib/schedule-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildPageMetadata(raw, "schedule");
}

export default async function SchedulePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const copy = dict.schedule;
  const scheduleAreas = await getScheduleAreas();

  return (
    <>
      <PageBanner
        title={copy.title}
        subtitle={copy.subtitle}
        imageSrc="/images/banner-schedule.jpg"
      />

      <section className="section-pad mx-auto max-w-6xl">
        {copy.note ? (
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-[var(--ulogix-muted)] md:text-base">
            {copy.note}
          </p>
        ) : null}

        <div className="space-y-10">
          {scheduleAreas.map((block) => (
            <div
              key={block.id}
              className="overflow-hidden rounded-lg ring-1 ring-[var(--iris-navy)]/10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 bg-[var(--iris-navy)] px-4 py-3 text-white md:px-5">
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-wide md:text-xl">
                  {block.area}
                </h2>
                <p className="text-sm text-white/70">
                  {raw === "zh" ? block.labelZh : block.labelEn}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1e3a5f] text-white">
                      <th className="border border-white/20 px-3 py-2.5 text-center font-semibold">
                        {copy.columns.area}
                      </th>
                      <th className="border border-white/20 px-3 py-2.5 text-center font-semibold">
                        {copy.columns.vessel}
                      </th>
                      <th className="border border-white/20 px-3 py-2.5 text-center font-semibold">
                        {copy.columns.laycan}
                      </th>
                      <th className="border border-white/20 px-3 py-2.5 text-center font-semibold">
                        {copy.columns.lp}
                      </th>
                      <th className="border border-white/20 px-3 py-2.5 text-center font-semibold">
                        {copy.columns.dp}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, index) => (
                      <tr
                        key={`${block.id}-${index}`}
                        className="bg-[#4a6fa5] text-white"
                      >
                        {index === 0 ? (
                          <td
                            rowSpan={block.rows.length}
                            className="border border-white/25 px-3 py-3 text-center align-middle font-semibold tracking-wide"
                          >
                            {block.area}
                          </td>
                        ) : null}
                        <td className="border border-white/25 px-3 py-2.5 text-center align-middle whitespace-nowrap">
                          {row.vessel}
                        </td>
                        <td className="border border-white/25 px-3 py-2.5 text-center align-middle whitespace-nowrap">
                          {row.laycan}
                        </td>
                        <td className="border border-white/25 px-3 py-2.5 text-center align-middle">
                          {row.lp}
                        </td>
                        <td className="border border-white/25 px-3 py-2.5 text-center align-middle leading-relaxed">
                          {row.dp.map((port) => (
                            <div key={port}>{port}</div>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
