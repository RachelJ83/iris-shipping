import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FleetGallery } from "@/components/FleetGallery";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary, isLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildPageMetadata(raw, "fleet");
}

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
      <PageBanner
        title={dict.fleet.title}
        subtitle={dict.fleet.subtitle}
        imageSrc="/images/banner-fleet.jpg"
      />

      <section className="section-pad mx-auto max-w-6xl">
        <div className="mb-10">
          <FleetGallery locale={raw} />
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

      <section className="w-full bg-black" aria-hidden>
        <video
          className="block h-auto max-h-[70vh] w-full object-cover"
          src="/videos/vessel.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </section>
    </>
  );
}
