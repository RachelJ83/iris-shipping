"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster?: string;
};

/**
 * Full-width looping ambient video. Mobile browsers (esp. WeChat/iOS) often
 * skip autoplay or collapse h-auto videos before metadata loads — reserve
 * aspect ratio and re-trigger muted play on mount.
 */
export function AmbientVideo({ src, poster }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
  }, [src]);

  return (
    <section className="w-full bg-black" aria-hidden>
      <div className="relative aspect-[21/9] w-full min-h-[160px] sm:min-h-[220px] md:aspect-[24/9] md:min-h-[280px] md:max-h-[70vh]">
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>
    </section>
  );
}
