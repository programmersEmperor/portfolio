import Link from "next/link";
import { site } from "@/content/site";

export const Logo = () => (
  <Link href="/" className="group inline-flex items-center gap-2.5" aria-label={`${site.name} — home`}>
    <span
      aria-hidden="true"
      className="grid size-7 place-items-center rounded-md border border-border-strong bg-surface font-mono text-xs font-semibold tracking-tight text-foreground transition-colors duration-150 group-hover:border-accent group-hover:text-accent"
    >
      MA
    </span>
    <span className="hidden text-sm font-medium tracking-tight sm:block">{site.name}</span>
  </Link>
);
