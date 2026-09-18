import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/content/types";
import { localePath } from "@/lib/i18n";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

function PhoneIcon() {
  return (
    <Image
      src="/images/icon-phone-match.png"
      alt=""
      width={200}
      height={200}
      className="mt-0.5 h-[15px] w-[15px] shrink-0 object-contain opacity-80"
      aria-hidden
    />
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-white/80"
      fill="none"
      aria-hidden
    >
      <rect x="3.5" y="6" width="17" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4.2 7.2 12 13.1l7.8-5.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer({ locale, dict }: Props) {
  const phoneHref = `tel:+${dict.contact.phone.replace(/\D/g, "")}`;
  const emailHref = `mailto:${dict.contact.email}`;

  return (
    <footer className="mt-auto bg-[var(--ulogix-deep)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.1fr_1.6fr] md:px-6">
        <div>
          <Link
            href={localePath(locale)}
            className="flex min-w-0 shrink items-end gap-1 sm:gap-1.5"
          >
            <Image
              src="/images/logo-iris.png"
              alt={`${dict.brand.nameZh} ${dict.brand.nameEn}`}
              width={912}
              height={1288}
              className="h-8 w-auto shrink-0 sm:h-10 md:h-11"
            />
            <span className="inline-flex min-w-0 flex-col items-stretch leading-none">
              <span className="whitespace-nowrap text-[11px] font-semibold text-white sm:text-sm md:text-[15px]">
                {dict.brand.nameZh}
              </span>
              <span className="header-brand-en">{dict.brand.nameEn}</span>
            </span>
          </Link>
          <ul className="mt-6 space-y-2.5 text-sm text-white/75">
            <li>{dict.contact.address}</li>
            <li className="flex items-start gap-2">
              <PhoneIcon />
              <a href={phoneHref} className="hover:text-white">
                {dict.contact.phone}
              </a>
            </li>
            <li className="flex -translate-x-[2px] items-start gap-2">
              <MailIcon />
              <a href={emailHref} className="hover:text-white">
                {dict.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--ulogix-red)]">
              {dict.services.title}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {dict.services.blocks.map((b) => (
                <li key={b.id}>
                  <Link
                    href={`${localePath(locale, "services")}#${b.id}`}
                    className="hover:text-white"
                  >
                    {b.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--ulogix-red)]">
              {dict.footer.quickLinks}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {dict.footer.links.map((item) => (
                <li key={item.href || "home"}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-bold tracking-wide text-[var(--ulogix-red)]">
              {dict.brand.slogan}
            </p>
            <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/70">
              <p>
                {dict.contact.phoneLabel}：
                <a href={phoneHref} className="hover:text-white">
                  {dict.contact.phone}
                </a>
              </p>
              <p className="whitespace-nowrap">
                {dict.contact.emailLabel}：
                <a href={emailHref} className="hover:text-white">
                  {dict.contact.email}
                </a>
              </p>
              {locale === "zh" ? (
                <div>
                  <p>{dict.contact.wechat}</p>
                  <Image
                    src="/images/wechat-qr.jpg"
                    alt={dict.contact.info.wechatQrAlt}
                    width={258}
                    height={258}
                    className="mt-3 h-auto w-[112px] rounded-sm bg-white p-1"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
        <p>{dict.footer.rights}</p>
        {dict.footer.icpBeian ? (
          <p className="mt-1.5">
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80"
            >
              {dict.footer.icpBeian}
            </a>
          </p>
        ) : null}
      </div>
    </footer>
  );
}
