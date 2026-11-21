import { marqueeTech } from "@/content/skills";

export const TechMarquee = () => (
  <div className="border-y border-border bg-surface/50">
    <div className="container-page flex items-center gap-8 py-5">
      <p className="hidden shrink-0 font-mono text-xs tracking-[0.14em] text-subtle uppercase md:block">
        Daily toolkit
      </p>
      <div className="mask-fade-x relative flex-1 overflow-hidden">
        <ul className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {[...marqueeTech, ...marqueeTech].map((tech, index) => (
            <li
              key={`${tech}-${index}`}
              aria-hidden={index >= marqueeTech.length}
              className="flex items-center gap-10 text-[0.9375rem] font-medium whitespace-nowrap text-muted"
            >
              {tech}
              <span aria-hidden="true" className="size-1 rounded-full bg-border-strong" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);
