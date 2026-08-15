"use client";

import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/types";

type Props = {
  items: CaseStudy[];
  casesHref: string;
};

export function CasesMarquee({ items, casesHref }: Props) {
  const track = [...items, ...items, ...items];

  return (
    <div className="case-marquee group/marquee relative mt-3 w-full overflow-hidden md:mt-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--ulogix-gray)] to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--ulogix-gray)] to-transparent md:w-24" />
      <div className="case-marquee__track flex w-max items-stretch gap-5 py-2 md:gap-6">
        {track.map((item, index) => (
          <Link
            key={`${item.slug}-${index}`}
            href={casesHref}
            className="group/card block w-[240px] shrink-0 transition-transform duration-300 hover:-translate-y-1.5 sm:w-[280px] md:w-[320px]"
          >
            <article>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover/card:scale-105"
                  sizes="320px"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[#0F172A]/35 transition-opacity duration-300 group-hover/card:opacity-0"
                  aria-hidden
                />
                <div className="absolute bottom-0 left-0 z-[1] bg-[var(--ulogix-red)] px-3 py-1 text-xs font-bold text-white">
                  IRIS
                </div>
              </div>
              <h3 className="mt-3 line-clamp-2 text-base font-semibold leading-snug text-[var(--ulogix-deep)]">
                {item.title}
              </h3>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
