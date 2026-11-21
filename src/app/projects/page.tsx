import { pageMetadata } from "@/lib/metadata";
import { ArrowUpRight } from "lucide-react";
import { projects, sideProjects } from "@/content/projects";
import { socials } from "@/content/site";
import { ProjectCard } from "@/components/projects/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Label } from "@/components/ui/section";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "SaaS products, AI applications and open-source packages built by Mutasim Al-Mualimi — including MaskAPI, Lumofy, CareIO and AI Recruiter.",
  path: "/projects",
});

const github = socials.find((social) => social.platform === "github");

const [lead, ...rest] = projects;

/** Fills a 6-column grid without leaving an empty cell: thirds, with the last row stretched to fit. */
const spanFor = (index: number, count: number) => {
  const remainder = count % 3;
  const lastRowStart = count - remainder;
  if (remainder === 0 || index < lastRowStart) return "md:col-span-2";
  return remainder === 2 ? "md:col-span-3" : "md:col-span-6";
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        path="/projects"
        title="Things I've designed, built and shipped."
        description="Products I co-founded, platforms I worked on with a team, and the open-source packages I maintain."
      />

      <section aria-label="Projects">
        <ul className="grid grid-cols-1 gap-px bg-border md:grid-cols-6">
          {lead ? (
            <li className="md:col-span-6">
              <ProjectCard project={lead} layout="wide" priority />
            </li>
          ) : null}
          {rest.map((project, index) => (
            <li key={project.slug} className={spanFor(index, rest.length)}>
              <ProjectCard project={project} priority={index < 2} />
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border">
        <div className="gutter flex flex-col gap-4 pt-16 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">More on GitHub</h2>
            <p className="mt-2 text-muted">Experiments, side projects and things I&apos;m learning in public.</p>
          </div>
          {github ? (
            <ButtonLink href={github.href} variant="secondary" size="sm">
              {github.handle} <ArrowUpRight />
            </ButtonLink>
          ) : null}
        </div>

        <ul className="divide-y divide-border border-t border-border">
          {sideProjects.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group gutter grid grid-cols-1 gap-2 py-5 transition-colors hover:bg-surface sm:grid-cols-[14rem_1fr_auto] sm:items-center sm:gap-8"
              >
                <span className="font-medium">{item.name}</span>
                <span className="text-[0.9375rem] text-muted">{item.description}</span>
                <Label className="flex items-center gap-3 normal-case">
                  {item.stack.join(" · ")}
                  <ArrowUpRight className="size-4 transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </Label>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ContactCta />
    </>
  );
}
