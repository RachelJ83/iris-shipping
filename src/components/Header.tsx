"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { localePath } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: Props) {
  const pathname = usePathname() || "";
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setPastHero(false);
      return;
    }

    const update = () => {
      const hero = document.getElementById("home-hero");
      const threshold = hero
        ? hero.offsetHeight - 8
        : Math.max(window.innerHeight - 8, 0);
      setPastHero(window.scrollY >= threshold);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  const solid = !isHome || pastHero;

  return (
    <header
      className={`z-[100] w-full transition-[background-color,box-shadow] duration-300 ${
        isHome
          ? pastHero
            ? "fixed inset-x-0 top-0"
            : "absolute inset-x-0 top-0"
          : "sticky top-0"
      }`}
    >
      <div
        className={
          solid
            ? "bg-[var(--ulogix-deep)] shadow-[0_2px_16px_rgba(0,0,0,0.22)]"
            : "bg-transparent"
        }
      >
        <div className="mx-auto flex max-w-[1200px] items-end justify-between gap-4 px-4 py-4 md:px-6 md:py-5">
          <div className="flex min-w-0 flex-1 items-end gap-8 lg:gap-[100px]">
            <Link href={localePath(locale)} className="shrink-0 pb-0.5">
              <Image
                src="/images/Logo.png"
                alt={`${dict.brand.nameZh} ${dict.brand.nameEn}`}
                width={200}
                height={56}
                className="h-10 w-auto md:h-11"
                priority
              />
            </Link>

            <nav className="hidden items-center gap-0.5 pb-1 lg:flex">
              {dict.nav.map((item) => {
                const href = localePath(locale, item.href);
                const active =
                  item.href === ""
                    ? isHome
                    : pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link
                    key={item.href || "home"}
                    href={href}
                    className={`px-3 py-1 text-[15px] font-medium tracking-wide transition ${
                      active
                        ? "text-[var(--ulogix-red)]"
                        : "text-white hover:text-[var(--ulogix-red)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-3 pb-0.5">
            <LanguageSwitch locale={locale} tone="dark" />
            <Link
              href={localePath(locale, "contact")}
              className="header-quote group inline-flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-200"
            >
              <span className="header-quote-icon flex h-10 w-10 items-center justify-center bg-[var(--ulogix-red)] transition-[border-radius] duration-200 ease-out">
                <svg
                  width="16"
                  height="12"
                  viewBox="0 0 16 12"
                  fill="#fff"
                  aria-hidden
                >
                  <path d="M15.5 0H.5C.36 0 .24.05.14.16A.5.5 0 0 0 0 .5v11c0 .14.05.26.14.36.1.1.22.14.36.14h15c.14 0 .25-.05.34-.14.1-.1.16-.22.16-.36V.5a.5.5 0 0 0-.16-.34A.5.5 0 0 0 15.5 0Zm-1.22 2.42-6 4a.6.6 0 0 1-.56 0l-6-4a.5.5 0 1 1 .56-.84L8 5.4l5.72-3.82a.5.5 0 1 1 .56.84Z" />
                </svg>
              </span>
              <span className="hidden sm:inline">{dict.cta.quote}</span>
            </Link>
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-4 pb-3 lg:hidden">
          {dict.nav.map((item) => (
            <Link
              key={item.href || "home"}
              href={localePath(locale, item.href)}
              className="whitespace-nowrap px-2.5 py-1 text-xs font-medium text-white/95"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
