"use client";

import type { PointerEvent, ReactNode } from "react";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Tracks the pointer and exposes it as --mx/--my for the `spotlight` utility (see globals.css).
 * Writes straight to the element's style — no React state, no re-renders on move.
 */
export const Spotlight = ({ children, className }: SpotlightProps) => {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const { left, top } = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - top}px`);
  };

  return (
    <div onPointerMove={handlePointerMove} className={className}>
      {children}
    </div>
  );
};
