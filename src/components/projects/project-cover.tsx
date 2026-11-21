import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

const objectPositions = { center: "object-center", left: "object-left", top: "object-top" } as const;

type ProjectCoverProps = {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Projects with real screenshots render the image; others get a designed cover
 * (a code sample for libraries, a branded mark for product work) in the project's accent.
 */
export const ProjectCover = ({ project, priority, sizes, className }: ProjectCoverProps) => {
  const { cover, accent } = project;

  return (
    <div
      className={cn("relative aspect-[1.91/1] overflow-hidden bg-surface-muted", className)}
      style={{ "--project-accent": accent } as CSSProperties}
    >
      {cover.kind === "image" ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority={priority}
          sizes={sizes ?? "(min-width: 1152px) 532px, (min-width: 768px) calc(50vw - 44px), calc(100vw - 40px)"}
          style={{ backgroundColor: cover.background }}
          className={cn(
            cover.fit === "contain" ? "object-contain" : "object-cover",
            objectPositions[cover.position ?? "center"],
            "transition-transform duration-700 ease-out group-hover:scale-[1.03]",
          )}
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center p-6 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-10"
          style={{
            background:
              "radial-gradient(120% 90% at 0% 0%, color-mix(in oklab, var(--project-accent) 38%, #0b0d12) 0%, #0b0d12 62%)",
          }}
        >
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60 invert" />
          {cover.kind === "code" ? <CodeWindow filename={cover.filename} code={cover.code} /> : null}
          {cover.kind === "brand" ? <BrandMark monogram={cover.monogram} tagline={cover.tagline} /> : null}
        </div>
      )}
    </div>
  );
};

const CodeWindow = ({ filename, code }: { filename: string; code: string }) => (
  <figure className="relative w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#0d1017]/90 shadow-2xl shadow-black/50 backdrop-blur">
    <figcaption className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
      <span className="size-2.5 rounded-full bg-white/15" />
      <span className="size-2.5 rounded-full bg-white/15" />
      <span className="size-2.5 rounded-full bg-white/15" />
      <span className="ml-2 font-mono text-[0.6875rem] text-white/50">{filename}</span>
    </figcaption>
    <pre className="overflow-hidden p-4 font-mono text-[0.6875rem] leading-relaxed text-white/85 sm:text-xs">
      <code>{code}</code>
    </pre>
  </figure>
);

const BrandMark = ({ monogram, tagline }: { monogram: string; tagline: string }) => (
  <div className="relative text-center">
    <p
      className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl"
      style={{ textShadow: "0 0 40px color-mix(in oklab, var(--project-accent) 70%, transparent)" }}
    >
      {monogram}
    </p>
    <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.16em] text-white/60 uppercase">{tagline}</p>
  </div>
);
