import { pageMetadata } from "@/lib/metadata";
import { ArrowUpRight } from "lucide-react";
import { projects, sideProjects } from "@/content/projects";
import { socials } from "@/content/site";
import { ProjectCard } from "@/components/projects/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Em, Section } from "@/components/ui/section";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "SaaS products, AI applications and open-source packages built by Mutasim Al-Mualimi — including MaskAPI, Lumofy, CareIO and AI Recruiter.",
  path: "/projects",
});

const github = socials.find((social) => social.platform === "github");

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title={
          <>
            Things I&apos;ve <Em>designed,</Em> built and shipped.
          </>
        }
        description="Products I co-founded, platforms I worked on with a team, and the open-source packages I maintain."
      />

      <section className="container-page" aria-label="Projects">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Reveal className="h-full">
                <ProjectCard project={project} priority={index < 2} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Section>
        <Reveal className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">More on GitHub</h2>
            <p className="mt-2 text-muted">Experiments, side projects and things I&apos;m learning in public.</p>
          </div>
          {github ? (
            <ButtonLink href={github.href} variant="secondary" size="sm">
              {github.handle} <ArrowUpRight />
            </ButtonLink>
          ) : null}
        </Reveal>

        <ul className="divide-y divide-border border-y border-border">
          {sideProjects.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 gap-2 py-5 sm:grid-cols-[14rem_1fr_auto] sm:items-center sm:gap-8"
              >
                <span className="font-medium group-hover:text-accent">{item.name}</span>
                <span className="text-[0.9375rem] text-muted">{item.description}</span>
                <span className="flex items-center gap-3 font-mono text-xs text-subtle">
                  {item.stack.join(" · ")}
                  <ArrowUpRight className="size-4 transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <ContactCta />
    </>
  );
}
