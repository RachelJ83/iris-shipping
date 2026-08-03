import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

/** Real image or labeled placeholder when src is missing. */
export function MediaFrame({ src, alt, className = "", priority }: Props) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-[var(--iris-steel)] text-sm text-white/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="rounded border border-dashed border-white/30 px-3 py-1.5 text-xs tracking-wide">
          Image placeholder
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="relative h-full min-h-[12rem] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}
