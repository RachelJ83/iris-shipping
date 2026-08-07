import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/MediaFrame";
import { PageBanner } from "@/components/PageBanner";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <PageBanner
        title={dict.services.title}
        subtitle={dict.services.subtitle}
        imageSrc="/images/banner2-v5.jpg"
        imageClassName="object-cover object-[center_calc(50%+20px)]"
      />

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 md:px-6 md:py-20">
        {dict.services.blocks.map((block, index) => {
          const reverse = index % 2 === 1;
          return (
            <section
              key={block.id}
              id={block.id}
              className="scroll-mt-28 grid items-center gap-8 md:grid-cols-2"
            >
              <div className={reverse ? "md:order-2" : undefined}>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--iris-orange)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--iris-ink)] md:text-3xl">
                  {block.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--iris-steel)]">
                  {block.body}
                </p>
                {block.highlights && block.highlights.length > 0 && (
                  <ul className="mt-6 space-y-2.5 border-l-2 border-[var(--ulogix-red)] pl-4">
                    {block.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-relaxed text-[var(--iris-ink)] md:text-base"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div
                className={`grid gap-3 ${
                  block.images.length > 1 ? "grid-cols-2" : "grid-cols-1"
                } ${reverse ? "md:order-1" : ""}`}
              >
                {block.images.map((src, imageIndex) => (
                  <MediaFrame
                    key={`${block.id}-${imageIndex}`}
                    src={src}
                    alt={block.title}
                    className={`rounded-lg ${
                      block.images.length === 1
                        ? "aspect-[16/10]"
                        : block.images.length === 3
                          ? "aspect-square first:col-span-2 first:aspect-[16/9]"
                          : "aspect-[4/3]"
                    }`}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
