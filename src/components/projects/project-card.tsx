import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./project-cover";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  className?: string;
};

export const ProjectCard = ({ project, priority, className }: ProjectCardProps) => (
  <article
    className={cn(
      "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-xl hover:shadow-foreground/5",
      className,
    )}
  >
    <ProjectCover project={project} priority={priority} className="border-b border-border" />

    <div className="flex flex-1 flex-col p-6 md:p-7">
      <div className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-wider text-subtle uppercase">
        <span>{project.category}</span>
        <span aria-hidden="true">·</span>
        <span>{project.year}</span>
      </div>

      <h3 className="mt-3 flex items-start justify-between gap-4 text-xl font-semibold tracking-tight">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
          {project.name}
        </Link>
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 shrink-0 text-subtle transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </h3>

      <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Tech stack">
        {project.stack.slice(0, 4).map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-border bg-surface-muted px-2.5 py-1 text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  </article>
);
