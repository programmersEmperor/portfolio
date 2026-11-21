import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Fades content in as it scrolls into view using a CSS scroll-driven animation (see `reveal` in
 * globals.css). No JavaScript and no hydration; unsupported browsers render the content as-is.
 */
export const Reveal = ({ children, className }: RevealProps) => (
  <div className={cn("reveal", className)}>{children}</div>
);
