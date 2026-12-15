import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders dictionary strings where `*words*` become an italic serif emphasis.
 * "Serenity and *beauty* come together." → Serenity and <em>beauty</em> come together.
 */
export function Emphasis({ text, emClassName }: { text: string; emClassName?: string }) {
  const parts = text.split("*");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className={cn("font-serif italic", emClassName ?? "text-terracotta")}>
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Plain-text version (for aria-labels, alt text, metadata). */
export function stripEmphasis(text: string): string {
  return text.replaceAll("*", "");
}
