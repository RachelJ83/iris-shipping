"use client";

import { useEffect, useState } from "react";
import type { FaqItem } from "@/content/types";

type Props = {
  items: FaqItem[];
  /** Open the first item by default on the full FAQ page */
  defaultOpenId?: string | null;
};

export function FaqAccordion({ items, defaultOpenId = null }: Props) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && items.some((item) => item.id === hash)) {
        setOpenId(hash);
        document.getElementById(hash)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [items]);

  return (
    <ul className="divide-y divide-black/5 border border-black/5 bg-white">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <li key={item.id} id={item.id} className="scroll-mt-28">
            <button
              type="button"
              className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition hover:bg-[var(--ulogix-gray)]/60 md:px-6"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
            >
              <span className="font-[family-name:var(--font-display)] text-base font-semibold leading-snug text-[var(--ulogix-deep)] md:text-lg">
                {item.q}
              </span>
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-sm font-bold text-white transition ${
                  open ? "bg-[var(--ulogix-deep)]" : "bg-[var(--ulogix-red)]"
                }`}
                aria-hidden
              >
                {open ? "−" : "+"}
              </span>
            </button>
            {open && (
              <div className="border-t border-black/5 bg-[var(--ulogix-gray)]/40 px-5 py-5 md:px-6">
                <p className="max-w-3xl text-sm font-light leading-relaxed text-gray-600 md:text-base">
                  {item.a}
                </p>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
