"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { ImageIcon } from "lucide-react";

/**
 * next/image wrapper used for every photo on the site.
 * If the file does not exist yet in /public, it renders a branded placeholder that shows
 * the expected path (e.g. "/images/suites/suite-3.jpg"), so photos can be dropped in later.
 * Always used with `fill` inside a positioned container.
 */
export function Photo({ src, alt, ...props }: ImageProps & { src: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <span
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden border border-line bg-pearl p-4 text-center"
      >
        <span aria-hidden className="azulejo absolute inset-0 opacity-[0.07]" />
        <ImageIcon aria-hidden className="relative size-6 text-wine/60" strokeWidth={1.3} />
        <span className="relative font-serif text-sm italic text-wine/80">{alt}</span>
        <code className="relative break-all text-[0.6rem] tracking-wide text-muted">{src}</code>
      </span>
    );
  }

  return <Image src={src} alt={alt} onError={() => setFailedSrc(src)} {...props} />;
}
