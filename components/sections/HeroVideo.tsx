"use client";

import { useEffect, useRef } from "react";

/**
 * Full-bleed background video. The poster is shown until the video can play
 * (and permanently if the file is missing or the visitor prefers reduced motion).
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React does not render the `muted` attribute on the server; set it before playing
    // so browsers allow autoplay.
    video.muted = true;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (motion.matches) video.pause();
      else void video.play().catch(() => {});
    };
    apply();
    motion.addEventListener("change", apply);
    return () => motion.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster={poster}
      aria-hidden
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
