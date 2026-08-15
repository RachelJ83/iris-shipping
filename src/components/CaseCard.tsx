import Image from "next/image";
import Link from "next/link";
import type { CaseStudy, CasesSection } from "@/content/types";

type Props = {
  item: CaseStudy;
  href: string;
  labels: CasesSection["labels"];
  /** Homepage teaser: image + title only */
  showMeta?: boolean;
  /** Cool navy overlay that fades out on hover */
  tintOverlay?: boolean;
  /** Homepage teaser — smaller image footprint */
  compact?: boolean;
};

export function CaseCard({
  item,
  href,
  labels,
  showMeta = true,
  tintOverlay = false,
  compact = false,
}: Props) {
  return (
    <Link
      href={href}
      className="group block transition-transform duration-300 hover:-translate-y-1.5"
    >
      <article
        className={
          showMeta
            ? "overflow-hidden border border-black/5 bg-white transition duration-300 hover:shadow-md"
            : "group"
        }
      >
        <div
          className={`relative overflow-hidden ${
            compact ? "aspect-[16/10] max-h-[220px] md:max-h-[240px]" : "aspect-[610/412]"
          }`}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes={compact ? "(max-width: 768px) 100vw, 380px" : "(max-width: 768px) 100vw, 50vw"}
          />
          {tintOverlay ? (
            <div
              className="pointer-events-none absolute inset-0 bg-[#0F172A]/35 transition-opacity duration-300 group-hover:opacity-0"
              aria-hidden
            />
          ) : null}
          <div className="absolute bottom-0 left-0 z-[1] bg-[var(--ulogix-red)] px-3 py-1 text-xs font-bold text-white">
            IRIS
          </div>
        </div>
        {showMeta ? (
          <div className="p-5">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-[var(--ulogix-deep)]">
              {item.title}
            </h3>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex gap-3">
                <dt className="shrink-0 font-semibold tracking-wide text-[var(--ulogix-deep)]">
                  {labels.date}
                </dt>
                <dd className="text-[var(--iris-ink)]">{item.date}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="shrink-0 font-semibold tracking-wide text-[var(--ulogix-deep)]">
                  {labels.route}
                </dt>
                <dd className="text-[var(--iris-ink)]">{item.route}</dd>
              </div>
            </dl>
          </div>
        ) : (
          <h3
            className={`font-semibold leading-snug text-[var(--ulogix-deep)] ${
              compact ? "mt-3 text-base" : "mt-4 text-lg"
            }`}
          >
            {item.title}
          </h3>
        )}
      </article>
    </Link>
  );
}
