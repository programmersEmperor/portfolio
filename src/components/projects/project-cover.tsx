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
          sizes={sizes ?? "(min-width: 1248px) 400px, (min-width: 768px) 33vw, 100vw"}
          style={{ backgroundColor: cover.background }}
          className={cn(
            "img-outline",
            cover.fit === "contain" ? "object-contain" : "object-cover",
            objectPositions[cover.position ?? "center"],
            "transition-transform duration-700 ease-out group-hover:scale-[1.03]",
          )}
        />
      ) : (
        // `dark` re-scopes the theme tokens so these covers stay dark in both themes.
        <div
          className="dark absolute inset-0 flex items-center justify-center bg-background p-6 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-10"
          style={{
            backgroundImage:
              "radial-gradient(90% 80% at 0% 0%, color-mix(in oklab, var(--project-accent) 26%, transparent), transparent 70%)",
          }}
        >
          <div aria-hidden="true" className="bg-dots mask-fade-radial absolute inset-0" />
          {cover.kind === "code" ? <CodeWindow filename={cover.filename} code={cover.code} /> : null}
          {cover.kind === "brand" ? <BrandMark monogram={cover.monogram} tagline={cover.tagline} /> : null}
        </div>
      )}
    </div>
  );
};

const CodeWindow = ({ filename, code }: { filename: string; code: string }) => (
  <figure className="edge-highlight relative w-full max-w-md overflow-hidden rounded-lg border border-border-strong bg-surface/90 text-foreground shadow-2xl shadow-black/40 backdrop-blur">
    <figcaption className="flex items-center gap-2 border-b border-border px-3.5 py-2">
      <span aria-hidden="true" className="size-2 rounded-full bg-border-strong" />
      <span className="font-mono text-[0.6875rem] text-subtle">{filename}</span>
    </figcaption>
    <pre className="overflow-hidden p-3.5 font-mono text-[0.6875rem] leading-relaxed text-muted sm:text-xs">
      <code>{code}</code>
    </pre>
  </figure>
);

const BrandMark = ({ monogram, tagline }: { monogram: string; tagline: string }) => (
  <div className="relative text-center text-foreground">
    <p
      className="text-4xl font-medium tracking-tighter sm:text-5xl"
      style={{ textShadow: "0 0 48px color-mix(in oklab, var(--project-accent) 65%, transparent)" }}
    >
      {monogram}
    </p>
    <p className="mt-3 font-mono text-[0.6875rem] tracking-wide text-subtle uppercase">{tagline}</p>
  </div>
);
