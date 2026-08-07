"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

type Props = {
  mainSrc: string;
  topSrc: string;
  bottomSrc: string;
};

const spring = { stiffness: 70, damping: 22, mass: 0.35 };

export function AboutCollage({ mainSrc, topSrc, bottomSrc }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Top-right: scroll → move right only
  const xTop = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 100]),
    spring,
  );

  // Bottom-left: keep vertical parallax; base position shifted left separately
  const yBottom = useSpring(
    useTransform(scrollYProgress, [0, 1], [20, -50]),
    spring,
  );

  return (
    <div
      ref={ref}
      className="about-us-media-box relative ml-auto w-full max-w-[540px]"
    >
      {/* Middle — static, no parallax */}
      <div className="relative z-[1] mx-auto w-[92%]">
        <div className="about-collage-item relative aspect-[490/367] overflow-hidden rounded-none">
          <Image
            src={mainSrc}
            alt=""
            fill
            className="object-cover"
            sizes="540px"
            priority
            unoptimized
          />
        </div>
      </div>

      {/* Top-right — start higher & further right; scroll → move right */}
      <motion.div
        style={{ x: xTop }}
        className="absolute -right-6 -top-5 z-[3] hidden w-[58%] lg:block 2xl:-right-10 2xl:-top-9"
      >
        <div className="about-collage-item relative aspect-[5/3] overflow-hidden rounded-none bg-[var(--iris-mist)]">
          <Image
            src={topSrc}
            alt=""
            fill
            className="object-cover object-center"
            sizes="320px"
            priority
            unoptimized
          />
        </div>
      </motion.div>

      {/* Bottom-left — start left 1/3 & down 1/2 of its own size */}
      <motion.div
        style={{ y: yBottom }}
        className="absolute bottom-0 left-0 z-[2] hidden w-[36%] lg:block"
      >
        <div className="about-collage-item relative aspect-[3/4] -translate-x-1/3 translate-y-[42%] overflow-hidden rounded-none bg-white shadow-md">
          <Image
            src={bottomSrc}
            alt=""
            fill
            className="object-cover object-center"
            sizes="240px"
            unoptimized
          />
        </div>
      </motion.div>
    </div>
  );
}
