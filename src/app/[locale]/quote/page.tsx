import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/PageBanner";
import { QuoteForm } from "@/components/QuoteForm";
import { getDictionary, isLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildPageMetadata(raw, "quote");
}

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const q = dict.quote;

  return (
    <>
      <PageBanner
        title={q.title}
        subtitle={q.subtitle}
        imageSrc="/images/banner-quote.jpg"
        priority
      />

      <section className="bg-[var(--iris-mist)]">
        <div className="section-pad mx-auto max-w-3xl">
          <QuoteForm copy={q} locale={raw} />
        </div>
      </section>
    </>
  );
}
