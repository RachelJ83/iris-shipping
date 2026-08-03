import { notFound } from "next/navigation";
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
      <section className="bg-[var(--iris-navy)] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold md:text-5xl">
            {c.title}
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">{c.subtitle}</p>
        </div>
      </section>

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
