import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

export function Testimonial({
  quote,
  author,
  source,
  tone = "dark",
  className,
}: {
  quote: string;
  author: string;
  source: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <figure
      className={cn(
        "flex h-full flex-col justify-between p-8 sm:p-10",
        dark ? "bg-charcoal text-ivory" : "border border-sand bg-ivory text-charcoal",
        className,
      )}
    >
      <Quote aria-hidden className="size-8 text-gold" strokeWidth={1.25} />
      <blockquote className="mt-6 font-serif text-2xl italic leading-snug sm:text-[1.7rem]">
        <p>&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.22em]">
        <span aria-hidden className="h-px w-8 bg-gold" />
        <span>{author}</span>
        <span className={dark ? "text-ivory/50" : "text-muted"}>· {source}</span>
      </figcaption>
    </figure>
  );
}
