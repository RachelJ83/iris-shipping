import { MediaFrame } from "@/components/MediaFrame";

type Props = {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageClassName?: string;
  priority?: boolean;
};

/** Shared inner-page hero — fixed min-height so all banners match About. */
export function PageBanner({
  title,
  subtitle,
  imageSrc,
  imageClassName,
  priority,
}: Props) {
  return (
    <section className="relative overflow-hidden bg-[var(--iris-navy)] text-white">
      <div className="absolute inset-0 opacity-30">
        <MediaFrame
          src={imageSrc}
          alt=""
          className="absolute inset-0"
          imageClassName={imageClassName}
          priority={priority}
        />
      </div>
      <div className="relative mx-auto flex min-h-[14rem] max-w-6xl items-center px-4 py-12 sm:min-h-[17.5rem] sm:py-16 md:min-h-[19rem] md:px-6 md:py-20">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold uppercase tracking-wide sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base md:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
