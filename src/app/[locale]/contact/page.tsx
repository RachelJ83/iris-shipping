import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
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
  return buildPageMetadata(raw, "contact");
}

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
        imageSrc="/images/banner-contact.jpg"
        imageClassName="object-cover object-[center_calc(50%+40px)] scale-[1.5] translate-x-[16%]"
        priority
      />

      <section className="section-pad mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
          <ContactInquiryForm copy={c.form} />

          <aside className="space-y-6">
            <div className="rounded-lg border border-black/5 bg-[var(--ulogix-deep)] p-6 text-white shadow-sm md:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold md:text-2xl">
                {c.info.title}
              </h2>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ulogix-red)]">
                    {c.addressLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/85 md:text-base">
                    {c.address}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ulogix-red)]">
                    {c.phoneLabel}
                  </p>
                  <p className="mt-2 text-base font-medium text-white">
                    <a href={`tel:+${c.phone.replace(/\D/g, "")}`} className="hover:underline">
                      {c.phone}
                    </a>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ulogix-red)]">
                    {c.emailLabel}
                  </p>
                  <p className="mt-2 whitespace-nowrap text-base font-medium text-white">
                    <a href={`mailto:${c.email}`} className="hover:underline">
                      {c.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {c.info.badges.map((badge) => (
                  <div
                    key={badge.title}
                    className="rounded-md border border-white/15 bg-white/8 px-4 py-3"
                  >
                    <p className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wide text-white">
                      {badge.title}
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      {badge.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--ulogix-red)]/40 bg-[var(--ulogix-red)]/15 px-4 py-2 text-sm font-semibold text-white">
                <span
                  className="inline-flex h-2 w-2 rounded-full bg-[var(--ulogix-red)]"
                  aria-hidden
                />
                {c.info.responsePromise}
              </div>
            </div>

            <div className="rounded-lg border border-black/5 bg-white p-5 shadow-sm">
              {c.wechatLabel ? (
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--iris-steel)]">
                  {c.wechatLabel}
                </p>
              ) : null}
              {c.info.wechatScanHint ? (
                <p className="text-sm font-medium text-[var(--ulogix-deep)]">
                  {c.info.wechatScanHint}
                </p>
              ) : null}
              <Image
                src="/images/wechat-qr.jpg"
                alt={c.info.wechatQrAlt}
                width={258}
                height={258}
                className="mt-4 h-auto w-[160px] rounded-md border border-[var(--iris-navy)]/10 bg-white"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
