"use client";

import Image from "next/image";

type Logo = {
  name: string;
  src: string;
  large?: boolean;
};

type Props = {
  logos: Logo[];
};

export function PartnersMarquee({ logos }: Props) {
  const track = [...logos, ...logos, ...logos];

  return (
    <div className="partner-marquee group/marquee relative mt-3 w-full overflow-hidden md:mt-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--ulogix-gray)] to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--ulogix-gray)] to-transparent md:w-24" />
      <div className="partner-marquee__track flex w-max items-center gap-16 py-4 md:gap-24">
        {track.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className={`flex shrink-0 items-center justify-center ${
              logo.large
                ? "h-[4.5rem] w-[200px] md:h-20 md:w-[230px]"
                : "h-14 w-[160px] md:h-16 md:w-[180px]"
            }`}
          >
            <Image
              src={logo.src}
              alt={logo.name}
              width={280}
              height={96}
              className={`w-auto max-w-full object-contain opacity-45 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 ${
                logo.large ? "h-14 md:h-[4.25rem]" : "h-10 md:h-12"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
