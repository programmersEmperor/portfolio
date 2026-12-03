import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Project } from "@/content/types";
import { Spotlight } from "@/components/ui/spotlight";
import { Label } from "@/components/ui/section";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./project-cover";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  /** "wide" puts the cover beside the copy — used for the lead project in a grid. */
  layout?: "stacked" | "wide";
  className?: string;
};

export const ProjectCard = ({ project, priority, layout = "stacked", className }: ProjectCardProps) => {
  const t = useTranslations("ProjectCard");
  const tCategories = useTranslations("ProjectCategories");
  const wide = layout === "wide";

  return (
    <Spotlight className={cn("spotlight h-full bg-background", className)}>
      <article className={cn("group relative grid h-full", wide ? "md:grid-cols-[1.25fr_1fr]" : "grid-rows-[auto_1fr]")}>
        <ProjectCover
          project={project}
          priority={priority}
          sizes={wide ? "(min-width: 768px) 55vw, 100vw" : undefined}
          className={cn("border-b border-border", wide && "md:aspect-auto md:min-h-96 md:border-e md:border-b-0")}
        />

        <div className={cn("flex flex-col px-5 py-6 md:px-8 md:py-8", wide && "md:justify-center md:py-10")}>
          <Label>
            {tCategories(project.category)} · {project.year}
          </Label>

          <h3
            className={cn(
              "mt-4 flex items-start justify-between gap-4 font-medium tracking-tight",
              wide ? "text-2xl md:text-3xl" : "text-xl",
            )}
          >
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
              {project.name}
            </Link>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-subtle transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
            />
          </h3>

          <p className={cn("mt-3 leading-relaxed text-muted", wide ? "max-w-md text-base" : "text-[0.9375rem]")}>
            {project.summary}
          </p>

          <p
            className="mt-auto pt-6 font-mono text-xs leading-relaxed text-subtle"
            aria-label={t("stack", { stack: project.stack.join(", ") })}
          >
            {project.stack.slice(0, wide ? 5 : 3).join(" / ")}
          </p>
        </div>
      </article>
    </Spotlight>
  );
};
