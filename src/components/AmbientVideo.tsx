"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster?: string;
};

/**
 * Full-width looping ambient video. Load only when near the viewport so the
 * homepage does not download 10MB+ before the user scrolls here.
 */
export function AmbientVideo({ src, poster }: Props) {
  const wrapRef = useRef<HTMLElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true);
      },
      { rootMargin: "200px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !active) return;
    el.muted = true;
    el.defaultMuted = true;
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "true");
    el.setAttribute("x5-playsinline", "true");
    el.setAttribute("x5-video-player-type", "h5");

    const tryPlay = () => {
      const p = el.play();
      if (p) void p.catch(() => {});
    };

    tryPlay();
    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);
    const onVisible = () => {
      if (document.visibilityState === "visible") tryPlay();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [src, active]);

  return (
    <section ref={wrapRef} className="w-full bg-black" aria-hidden>
      <div className="relative aspect-[21/9] w-full min-h-[160px] sm:min-h-[220px] md:aspect-[24/9] md:min-h-[280px] md:max-h-[70vh]">
        {active ? (
          <video
            ref={ref}
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          poster && (
            <Image
              src={poster}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
          )
        )}
      </div>
    </section>
  );
}
