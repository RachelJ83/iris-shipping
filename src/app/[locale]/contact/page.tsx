import { notFound } from "next/navigation";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const c = dict.contact;

  return (
    <>
      <PageBanner
        title={c.title}
        subtitle={c.subtitle}
        imageSrc="/images/banner4-v10.jpg"
        imageClassName="object-cover object-[center_calc(50%+40px)] scale-[1.5] translate-x-[16%]"
        priority
      />

      <section className="section-pad mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-lg bg-white p-8 ring-1 ring-[var(--iris-navy)]/10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iris-orange)]">
              {c.addressLabel}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--iris-ink)]">
              {c.address}
            </p>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iris-orange)]">
              {c.partnersLabel}
            </p>
            <ul className="mt-3 space-y-2">
              {c.partners.map((p) => (
                <li key={p} className="text-sm font-medium text-[var(--iris-steel)]">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg bg-[var(--iris-mist)] p-8">
            <p className="text-sm leading-relaxed text-[var(--iris-steel)]">
              {raw === "zh"
                ? "电话与邮箱信息待补充。当前可先通过地址与合作渠道对接。"
                : "Phone and email to be added. For now, reach us via the office address and partner channels."}
            </p>
            <div className="mt-6 space-y-3">
              <div className="rounded-md border border-dashed border-[var(--iris-navy)]/25 bg-white/60 px-4 py-3 text-sm text-[var(--iris-steel)]">
                Tel: — placeholder —
              </div>
              <div className="rounded-md border border-dashed border-[var(--iris-navy)]/25 bg-white/60 px-4 py-3 text-sm text-[var(--iris-steel)]">
                Email: — placeholder —
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
