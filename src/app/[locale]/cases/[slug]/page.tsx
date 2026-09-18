import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/PageBanner";
import { casesEn } from "@/content/cases.en";
import { casesZh } from "@/content/cases.zh";
import { getDictionary, isLocale, localePath, locales } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const slugs = new Set([
    ...casesZh.items.map((item) => item.slug),
    ...casesEn.items.map((item) => item.slug),
  ]);
  return locales.flatMap((locale) =>
    [...slugs].map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const cases = raw === "en" ? casesEn : casesZh;
  const item = cases.items.find((c) => c.slug === slug);
  if (!item) return buildPageMetadata(raw, "cases");
  const suffix = raw === "en" ? "IRIS Shipping" : "艾瑞斯航运";
  return buildPageMetadata(raw, "cases", {
    title: `${item.title} | ${suffix}`,
    description: item.summary || item.title,
    pathSuffix: item.slug,
  });
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const cases = dict.cases;
  const item = cases.items.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <>
      <PageBanner
        title={item.title}
        subtitle={item.summary}
        imageSrc={item.image}
      />

      <section className="section-pad mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="relative aspect-[16/10] overflow-hidden border border-black/5">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
              priority
            />
          </div>

          <div className="rounded-lg border border-black/5 bg-white p-6 md:p-8">
            <dl className="space-y-5">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ulogix-deep)]">
                  {cases.labels.date}
                </dt>
                <dd className="mt-2 text-lg text-[var(--iris-ink)]">{item.date}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ulogix-deep)]">
                  {cases.labels.route}
                </dt>
                <dd className="mt-2 text-lg text-[var(--iris-ink)]">{item.route}</dd>
              </div>
            </dl>

            {item.body ? (
              <div className="mt-8 border-t border-black/5 pt-6">
                <p className="text-base leading-relaxed text-[var(--iris-steel)]">
                  {item.body}
                </p>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localePath(raw, "quote")}
                className="inline-flex items-center gap-3 border border-[var(--ulogix-red)] bg-[var(--ulogix-red)] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-[var(--ulogix-red)]"
              >
                {dict.cta.quote}
                <span aria-hidden>→</span>
              </Link>
              <Link
                href={localePath(raw, "cases")}
                className="inline-flex items-center gap-3 border border-[var(--ulogix-deep)] bg-white px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[var(--ulogix-deep)] transition hover:bg-[var(--ulogix-deep)] hover:text-white"
              >
                {raw === "zh" ? "返回案例列表" : "Back to cases"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
