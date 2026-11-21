import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Em, Section, SectionHeading } from "@/components/ui/section";

export const FeaturedProjects = () => (
  <Section id="work">
    <SectionHeading
      eyebrow="Selected work"
      title={
        <>
          Products I&apos;ve <Em>built</Em> and shipped.
        </>
      }
      description="From a SaaS I co-founded to AI products and the platforms I worked on as part of a team."
      action={
        <ButtonLink href="/projects" variant="secondary" size="sm">
          All projects <ArrowRight />
        </ButtonLink>
      }
    />

    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {featuredProjects.map((project) => (
        <li key={project.slug}>
          <Reveal className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);
