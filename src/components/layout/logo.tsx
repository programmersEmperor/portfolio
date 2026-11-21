import Link from "next/link";
import { site } from "@/content/site";

export const Logo = () => (
  <Link href="/" className="group inline-flex items-center gap-2.5">
    <span
      aria-hidden="true"
      className="grid size-8 place-items-center rounded-lg bg-foreground font-mono text-[0.8125rem] font-semibold tracking-tight text-background transition-transform duration-300 group-hover:-rotate-6"
    >
      MA
    </span>
    <span className="sr-only text-[0.9375rem] font-semibold tracking-tight sm:not-sr-only">{site.name}</span>
  </Link>
);
