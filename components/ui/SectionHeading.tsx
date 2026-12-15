import type { ReactNode } from "react";
import { Emphasis } from "@/components/ui/Emphasis";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** Eyebrow + editorial serif title (+ optional lead), used at the top of every section. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  id,
  className,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  /** "dark" = section with charcoal background. */
  tone?: "light" | "dark";
  /** id for the <h2>, to be referenced by aria-labelledby. */
  id?: string;
  className?: string;
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center [&_.eyebrow]:justify-center",
        className,
      )}
    >
      <p className={cn("eyebrow", dark && "text-gold-light")}>{eyebrow}</p>
      <h2
        id={id}
        className={cn(
          "display mt-5 text-[2.6rem] sm:text-5xl lg:text-[3.6rem]",
          dark ? "text-ivory" : "text-charcoal",
        )}
      >
        <Emphasis text={title} emClassName={dark ? "text-gold-light" : "text-terracotta"} />
      </h2>
      {lead ? (
        <p className={cn("lead mt-6", dark && "text-ivory/70", align === "center" && "mx-auto max-w-2xl")}>
          {lead}
        </p>
      ) : null}
      {children}
    </Reveal>
  );
}
