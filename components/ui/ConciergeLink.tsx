"use client";

import type { ReactNode } from "react";
import { presetConcierge, type ConciergeCategory } from "@/lib/concierge";

/**
 * Anchor to the Concierge form that also preselects a category (and optional note).
 * Without JavaScript it still scrolls to #concierge.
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
  return (
    <a
      href="#concierge"
      className={className}
      onClick={() => {
        presetConcierge({ category, notes });
        onNavigate?.();
      }}
    >
      {children}
    </a>
  );
}
