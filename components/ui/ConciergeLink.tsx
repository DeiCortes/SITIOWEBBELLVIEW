"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { goToConcierge, type ConciergeCategory } from "@/lib/concierge";

/**
 * Anchor to the Concierge form that also preselects a category (and optional note).
 * Without JavaScript it still scrolls to #concierge. On pages without the form it takes the
 * visitor to the home page form, keeping the preselection.
 */
export function ConciergeLink({
  category,
  notes,
  className,
  children,
  onNavigate,
}: {
  category: ConciergeCategory;
  notes?: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  return (
    <a
      href="#concierge"
      className={className}
      onClick={(event) => {
        const target = goToConcierge({ category, notes });
        if (target) {
          event.preventDefault();
          router.push(target);
        }
        onNavigate?.();
      }}
    >
      {children}
    </a>
  );
}
