"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/content/types";

export function LanguageSwitch({
  locale,
  tone = "light",
}: {
  locale: Locale;
  tone?: "light" | "dark";
}) {
  const pathname = usePathname() || "/";
  const other: Locale = locale === "zh" ? "en" : "zh";
  const rest = pathname.replace(/^\/(zh|en)/, "") || "";
  const href = `/${other}${rest}`;

  const cls =
    tone === "dark"
      ? "border-white/40 text-white hover:border-white hover:bg-white/10"
      : "border-[var(--ulogix-deep)]/20 text-[var(--ulogix-deep)] hover:bg-black/5";

  return (
    <Link
      href={href}
      className={`border px-2.5 py-1 text-xs font-semibold tracking-wide transition ${cls}`}
      aria-label="Switch language"
    >
      {other === "zh" ? "中文" : "EN"}
    </Link>
  );
}
