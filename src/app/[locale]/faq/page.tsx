import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const faq = dict.faq;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageBanner
        title={faq.title}
        subtitle={faq.subtitle}
        imageSrc="/images/banner1.jpg"
      />

      <section className="section-pad mx-auto max-w-6xl">
        <FaqAccordion items={faq.items} defaultOpenId={faq.items[0]?.id} />

        <div className="mt-12 flex flex-wrap items-center gap-4 border border-black/5 bg-[var(--ulogix-gray)] px-6 py-8">
          <p className="flex-1 text-sm leading-relaxed text-gray-600 md:text-base">
            {raw === "zh"
              ? "没有找到您的问题？提交货物与航线信息，我们的团队将尽快回复。"
              : "Don’t see your question? Share cargo and routing details — our team will get back to you shortly."}
          </p>
          <Link
            href={localePath(raw, "quote")}
            className="inline-flex items-center gap-3 bg-[var(--ulogix-red)] px-5 py-3 text-sm font-bold uppercase tracking-wide text-white"
          >
            {dict.cta.quote}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
