import Image from "next/image";
import Link from "next/link";

export type ServiceCard = {
  title: string;
  lines: string[];
  image: string;
  href: string;
};

type Props = {
  title: string;
  cards: ServiceCard[];
  ctaLabel: string;
  ctaHref: string;
};

export function ServicesShowcase({ title, cards, ctaLabel, ctaHref }: Props) {
  return (
    <section className="bg-[var(--ulogix-gray)]">
      <div className="section-pad mx-auto max-w-6xl">
        <h2 className="section-title text-center">{title}</h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {cards.map((card, index) => (
            <Link
              key={`${index}-${card.title}`}
              href={card.href}
              className="service-box-classic group w-full max-w-none"
            >
              {/* Fixed template ratio 390×250 — avoid aspect-[390/250] (Tailwind slash bug) */}
              <div
                className="relative w-full overflow-hidden"
                style={{ aspectRatio: "390 / 250" }}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="service-box-classic__img object-cover"
                  sizes="(max-width: 1024px) 50vw, 390px"
                />
                <div className="service-box-classic__caption">
                  <span className="service-box-classic__title">
                    {card.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={ctaHref}
            className="inline-flex bg-[var(--ulogix-deep)] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[var(--ulogix-red)]"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
