import Link from "next/link";
import type { Dictionary, Locale } from "@/content/types";
import { localePath } from "@/lib/i18n";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: Props) {
  return (
    <footer className="mt-auto bg-[var(--ulogix-deep)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.1fr_1.6fr] md:px-6">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-wide">
            {dict.brand.nameEn}
          </p>
          <p className="mt-1 text-sm text-white/70">{dict.brand.nameZh}</p>
          <ul className="mt-6 space-y-2 text-sm text-white/75">
            <li>{dict.contact.address}</li>
            <li>{dict.topbar.phone}</li>
            <li>{dict.topbar.email}</li>
          </ul>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--ulogix-red)]">
              {dict.services.title}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {dict.services.blocks.slice(0, 5).map((b) => (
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
              {dict.nav.map((item) => (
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
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--ulogix-red)]">
              {dict.brand.slogan}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {dict.contact.partnersLabel}: {dict.contact.partners.join(" · ")}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
        {dict.footer.rights}
      </div>
    </footer>
  );
}
