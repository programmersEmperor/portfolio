import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";

export const FeaturedProjects = () => {
  const [lead, ...rest] = featuredProjects;

  return (
    <Section id="work">
      <SectionHeading
        title="Products shipped end to end."
        accent="Co-founded, AI-driven, team-built."
        action={
          <ButtonLink href="/projects" variant="secondary" size="sm">
            All projects <ArrowRight />
          </ButtonLink>
        }
      />

      <ul className="grid grid-cols-1 gap-px border-t border-border bg-border md:grid-cols-3">
        {lead ? (
          <li className="md:col-span-3">
            <ProjectCard project={lead} layout="wide" priority />
          </li>
        ) : null}
        {rest.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
};
