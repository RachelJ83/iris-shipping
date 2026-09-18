"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export type StatItem = {
  value: number;
  suffix: string;
  label: string;
};

type Props = {
  title: string;
  body: string;
  stats: StatItem[];
  videoSrc?: string;
  posterSrc?: string;
};

function AnimatedStat({ value, suffix, label }: StatItem) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const decimals = Number.isInteger(value) ? 0 : 1;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const start = performance.now();
    const factor = 10 ** decimals;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - p) ** 3;
      setN(Math.round(value * eased * factor) / factor);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, decimals]);

  return (
    <div ref={ref} className="box-counter min-w-0 flex-1 text-center sm:min-w-[140px]">
      <div className="box-counter-main flex items-end justify-center font-[family-name:var(--font-counter)] font-bold leading-none text-[var(--ulogix-red)]">
        <span className="text-[44px] sm:text-[52px] md:text-[70px] xl:text-[78px]">
          {decimals ? n.toFixed(decimals) : n}
        </span>
        <span className="counter-postfix mb-1 ml-1 text-[22px] sm:text-[26px] md:text-[34px] xl:text-[39px]">
          {suffix}
        </span>
      </div>
      <div className="mx-auto mt-3 h-0.5 w-16 bg-[var(--ulogix-red)] sm:mt-4 sm:w-20" />
      <p className="box-counter-title mt-3 text-[16px] text-[#545F6B] sm:mt-4 sm:text-[18px] md:text-[22px] xl:text-[26px]">
        {label}
      </p>
    </div>
  );
}

function IntroVideo({
  videoSrc,
  posterSrc,
}: {
  videoSrc: string;
  posterSrc: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  /** Native bar only after playback starts — avoids Safari overlay + custom button ghosting */
  const showControls = playing && hovered;

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  return (
    <div
      className="group relative z-10 w-full overflow-hidden bg-black shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[16/10] w-full bg-[#0b1b2b]">
        <video
          key={videoSrc}
          ref={videoRef}
          className="iris-intro-video h-full w-full scale-[1.02] object-cover object-bottom"
          controls={showControls}
          controlsList="nodownload noplaybackrate"
          playsInline
          preload="none"
          poster={posterSrc}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            className="absolute inset-0 z-[2] flex items-center justify-center bg-transparent"
            aria-label="Play video"
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="white"
              aria-hidden
              className="drop-shadow-md transition hover:scale-110 md:h-12 md:w-12"
            >
              <path d="M8 5v14l11-7L8 5z" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export function OpportunityBand({
  title,
  body,
  stats,
  videoSrc = "/videos/iris-intro-zh.mp4",
  posterSrc = "/videos/iris-intro.jpg",
}: Props) {
  return (
    <section className="overflow-hidden bg-white">
      {/*
        Blue block height = title/body + exactly half the video.
        Video is absolute and hangs into the white area below (template double-bg).
        16/10 aspect → half height = 31.25% of video width.
      */}
      <div className="bg-[var(--ulogix-deep)] pt-16 text-center md:pt-20">
        <div className="mx-auto w-full px-4 md:px-8">
          <h2 className="mx-auto max-w-5xl text-center font-[family-name:var(--font-display)] text-[15px] font-bold uppercase leading-tight text-white sm:text-xl md:text-3xl lg:text-[2.35rem]">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-white/75 md:text-lg">
            {body}
          </p>
        </div>

        <div className="relative mx-auto mt-14 w-full max-w-xl px-4 md:mt-16 md:max-w-2xl md:px-6 lg:max-w-3xl">
          {/* Reserves only the top half of the video inside the blue band */}
          <div className="relative w-full pb-[31.25%]">
            <div className="absolute inset-x-0 top-0">
              <IntroVideo videoSrc={videoSrc} posterSrc={posterSrc} />
            </div>
          </div>
        </div>
      </div>

      {/* Clear the hanging bottom half of the video, then stats */}
      <div className="mx-auto max-w-xl px-4 md:max-w-2xl md:px-6 lg:max-w-3xl">
        <div className="aspect-[16/5]" aria-hidden />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-10 text-center sm:flex-row sm:justify-between sm:gap-6 md:px-6 md:pb-20 md:pt-12">
        {stats.map((stat) => (
          <AnimatedStat key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}
