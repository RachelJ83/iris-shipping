import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutCollage } from "@/components/AboutCollage";
import { CasesMarquee } from "@/components/CasesMarquee";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroSlider } from "@/components/HeroSlider";
import { OpportunityBand } from "@/components/OpportunityBand";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import { AmbientVideo } from "@/components/AmbientVideo";
import { RoutesMap } from "@/components/RoutesMap";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { TextArrowLink } from "@/components/TextArrowLink";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  return buildPageMetadata(raw, "home");
}

const partnerLogos = [
  { name: "FEDNAV", src: "/images/partners/logo-1.png" },
  { name: "宏达航运", src: "/images/partners/logo-2.png" },
  { name: "CLIPPER", src: "/images/partners/logo-3.png" },
  { name: "CHINALAND SHIPPING", src: "/images/partners/logo-4.png" },
  { name: "春安航运", src: "/images/partners/logo-5.png" },
  { name: "SEAGO", src: "/images/partners/logo-6.png" },
  { name: "ASA", src: "/images/partners/logo-7.png" },
  { name: "启航海运", src: "/images/partners/logo-8.png", large: true },
  { name: "ACE", src: "/images/partners/logo-9.jpg", large: true },
  { name: "Partner 10", src: "/images/partners/logo-10.jpg", large: true },
  { name: "南京远洋", src: "/images/partners/logo-11.png" },
  { name: "龙腾海运", src: "/images/partners/logo-12.jpg", large: true },
  { name: "Pacific Basin", src: "/images/partners/pacific-basin.png", large: true },
  { name: "COSCO SHIPPING", src: "/images/partners/cosco.png", large: true },
  { name: "TOPSKEEN", src: "/images/partners/topskeen.png", large: true },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSlider locale={raw} dict={dict} />

      {/* About — tall white band like ULogix, collage pushed right */}
      <section className="flex items-center bg-white lg:min-h-[92svh]">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 px-4 py-14 md:gap-10 md:px-6 md:py-28 lg:grid-cols-2 lg:gap-6 xl:gap-10">
          <div className="max-w-xl lg:pr-4">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--ulogix-deep)] sm:text-2xl md:text-3xl">
              {dict.home.aboutTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:mt-8 md:text-lg">
              {dict.home.aboutBody}
            </p>
            <TextArrowLink
              href={localePath(raw, "about")}
              className="mt-8 text-lg"
            >
              {dict.home.aboutCta}
            </TextArrowLink>
          </div>
          <div className="relative flex justify-end lg:translate-x-4 xl:translate-x-10">
            <AboutCollage
              mainSrc="/images/about3.jpg"
              topSrc="/images/about2-v7.jpg"
              bottomSrc="/images/about-collage-side.jpg"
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
        posterSrc={
          raw === "zh"
            ? "/videos/iris-intro.jpg"
            : "/videos/iris-intro-en.jpg"
        }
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

      {/* Core routes — full-width immersive map */}
      <RoutesMap
        title={dict.home.routesTitle}
        routes={dict.home.coreRoutes}
        locale={raw}
        scheduleHref={localePath(raw, "schedule")}
        scheduleLabel={dict.home.viewScheduleCta}
      />

      {/* Partners — grayscale marquee, color on hover */}
      <section className="bg-[var(--ulogix-gray)]">
        <div className="mx-auto max-w-6xl px-4 pt-14 md:px-6 md:pt-20">
          <h2 className="section-title normal-case">{dict.home.partnersTitle}</h2>
        </div>
        <div className="pb-10 md:pb-12">
          <PartnersMarquee logos={partnerLogos} />
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-[var(--ulogix-gray)] pb-10 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 pt-6 md:px-6 md:pt-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-title normal-case">{dict.cases.homeTitle}</h2>
            <TextArrowLink href={localePath(raw, "cases")}>
              {raw === "zh" ? "查看全部案例" : "View all cases"}
            </TextArrowLink>
          </div>
        </div>
        <CasesMarquee
          items={dict.cases.items}
          casesHref={localePath(raw, "cases")}
        />
      </section>

      {/* FAQ — homepage only, five questions */}
      <section id="faq" className="bg-[var(--ulogix-gray)]">
        <div className="section-pad mx-auto max-w-6xl">
          <h2 className="section-title normal-case">{dict.faq.homeTitle}</h2>
          <div className="mt-8">
            <FaqAccordion items={dict.faq.items} />
          </div>
        </div>
      </section>

      {/* Globe video: desktop only — mobile WeChat/iOS block muted autoplay */}
      <div className="hidden md:block">
        <AmbientVideo
          src="/videos/globe.mp4"
          poster="/videos/globe-poster.jpg"
        />
      </div>
    </>
  );
}
