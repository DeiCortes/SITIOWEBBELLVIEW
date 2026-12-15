import { cn } from "@/lib/utils";

/** Typographic wordmark. Swap for the official logo (SVG in /public) when available. */
export function Logo({ tagline, className }: { tagline: string; className?: string }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className="font-serif text-[1.7rem] font-medium tracking-[0.02em]">
        Bell<em className="italic">View</em>
      </span>
      <span className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.32em] opacity-70">
        {tagline}
      </span>
    </span>
  );
}
