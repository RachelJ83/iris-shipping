import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AboutCollage } from "@/components/AboutCollage";
import { HeroSlider } from "@/components/HeroSlider";
import { OpportunityBand } from "@/components/OpportunityBand";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <HeroSlider locale={raw} dict={dict} />

      {/* About — tall white band like ULogix, collage pushed right */}
      <section className="flex min-h-[92svh] items-center bg-white">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-2 lg:gap-6 xl:gap-10">
          <div className="max-w-xl lg:pr-4">
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--ulogix-deep)] md:text-5xl">
              {dict.home.aboutTitle}
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
              {dict.home.aboutBody}
            </p>
            <Link
              href={localePath(raw, "about")}
              className="mt-8 inline-flex items-center gap-4 font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-wide text-[var(--ulogix-deep)]"
            >
              {dict.home.aboutCta}
              <span className="flex h-7 w-7 items-center justify-center bg-[var(--ulogix-red)] text-sm text-white">
                →
              </span>
            </Link>
          </div>
          <div className="relative flex justify-end lg:translate-x-4 xl:translate-x-10">
            <AboutCollage
              mainSrc="/template/index-1-490x367.jpg"
              topSrc="/images/about2.jpg"
              // Linux/Vercel is case-sensitive; keep lowercase path + file
              bottomSrc="/images/about1.jpg"
            />
          </div>
        </div>
      </section>

      <OpportunityBand
        title={dict.home.opportunityTitle}
        body={dict.home.opportunityBody}
        stats={dict.home.stats}
        videoSrc={
          raw === "zh"
            ? "/videos/iris-intro-zh.mp4"
            : "/videos/iris-intro-en.mp4"
        }
        posterSrc="/videos/iris-intro.jpg"
      />

      <ServicesShowcase
        title={dict.home.servicesTitle}
        cards={dict.home.serviceCards.map((card) => ({
          ...card,
          href: localePath(raw, card.href),
        }))}
        ctaLabel={dict.home.servicesCta}
        ctaHref={localePath(raw, "services")}
      />

      {/* Partners */}
      <section className="section-pad mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-[family-name:var(--font-display)] text-2xl font-bold uppercase md:text-3xl">
          {dict.home.partnersTitle}{" "}
          <span className="text-[var(--ulogix-red)]">
            {dict.contact.partners.join(" / ")}
          </span>
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {dict.home.routes.map((route) => (
            <li
              key={route}
              className="border border-black/5 bg-[var(--ulogix-gray)] px-4 py-4 text-sm text-[var(--ulogix-deep)]"
            >
              {route}
            </li>
          ))}
        </ul>
      </section>

      {/* Latest news — keep layout, use ops photos */}
      <section className="section-pad mx-auto max-w-6xl pt-0">
        <h2 className="section-title normal-case">
          {raw === "zh" ? "业务动态" : "Latest news"}
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            {
              img: "/template/post-1-610x412.jpg",
              title:
                raw === "zh"
                  ? "钢材与吨袋散杂运输持续服务核心航线"
                  : "Steel & jumbo-bag breakbulk on core lanes",
            },
            {
              img: "/template/post-2-610x412.jpg",
              title:
                raw === "zh"
                  ? "车辆与工程项目物流经验不断积累"
                  : "Growing expertise in vehicle & project cargo",
            },
          ].map((item) => (
            <article key={item.title} className="group">
              <div className="relative aspect-[610/412] overflow-hidden">
                <Image
                  src={item.img}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="610px"
                />
                <div className="absolute bottom-0 left-0 bg-[var(--ulogix-red)] px-3 py-1 text-xs font-bold text-white">
                  IRIS
                </div>
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--ulogix-deep)]">
                {item.title}
              </h3>
            </article>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-[var(--ulogix-deep)]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 text-white md:grid-cols-2 md:px-6">
          <p className="text-sm leading-relaxed text-white/80 md:text-base">
            {dict.home.fleetPreviewBody}
          </p>
          <p className="text-sm leading-relaxed text-white/80 md:text-base">
            {dict.brand.slogan}
          </p>
        </div>
      </section>
    </>
  );
}
