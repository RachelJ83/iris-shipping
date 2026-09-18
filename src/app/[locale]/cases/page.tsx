import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseCard } from "@/components/CaseCard";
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
  return buildPageMetadata(raw, "cases");
}

export default async function CasesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const cases = dict.cases;

  return (
    <>
      <PageBanner
        title={cases.title}
        subtitle={cases.subtitle}
        imageSrc="/images/banner-case.jpg"
      />

      <section className="section-pad mx-auto max-w-6xl">
        <ul className="grid gap-6 md:grid-cols-2">
          {cases.items.map((item) => (
            <li key={item.slug}>
              <CaseCard
                item={item}
                href={localePath(raw, `cases/${item.slug}`)}
                labels={cases.labels}
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
