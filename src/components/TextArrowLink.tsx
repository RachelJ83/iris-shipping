import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

/** Text + red square arrow — shared by About / Cases / FAQ teasers. */
export function TextArrowLink({ href, children, className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--ulogix-deep)] transition-transform duration-300 hover:-translate-y-1 ${className || "text-sm"}`}
    >
      {children}
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[var(--ulogix-red)] text-white transition-colors duration-300 group-hover:bg-[var(--ulogix-deep)]">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
