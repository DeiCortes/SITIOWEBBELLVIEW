"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Official BellView crest (path and size in data/site.ts → logo).
 * `variant="light"` turns the wine crest white (for wine backgrounds) with a CSS filter.
 * Falls back to a typographic wordmark if the file is missing.
 */
export function Logo({
  variant = "default",
  className,
  priority = false,
}: {
  variant?: "default" | "light";
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className={cn("font-serif text-[1.7rem] font-medium", variant === "light" ? "text-white" : "text-wine", className)}>
        BellView
      </span>
    );
  }

  return (
    <Image
      src={site.logo.src}
      width={site.logo.width}
      height={site.logo.height}
      alt="BellView Hotel Boutique"
      unoptimized
      preload={priority}
      onError={() => setFailed(true)}
      className={cn("h-14 w-auto", variant === "light" && "brightness-0 invert", className)}
    />
  );
}
