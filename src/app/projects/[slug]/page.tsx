import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Code2, Globe, Package } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import type { ProjectLinkKind } from "@/content/types";
import { ProjectCover } from "@/components/projects/project-cover";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { PERSON_ID, breadcrumbs } from "@/lib/structured-data";
import { ContactCta } from "@/components/sections/contact-cta";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";

type Params = { slug: string };
type PageProps = { params: Promise<Params> };

export const dynamicParams = false;

export const generateStaticParams = (): Params[] => projects.map((project) => ({ slug: project.slug }));

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const project = getProject((await params).slug);
  if (!project) return {};
  const path = `/projects/${project.slug}`;
  // Per-project share image, generated at build time by ./opengraph-image.tsx.
  return pageMetadata({
    title: project.name,
    description: project.summary,
    path,
    image: `${path}/opengraph-image`,
  });
};

const linkIcons: Record<ProjectLinkKind, typeof Globe> = {
  live: Globe,
  source: Code2,
  package: Package,
};

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${site.url}/projects/${project.slug}#project`,
    name: project.name,
    description: project.summary,
    url: `${site.url}/projects/${project.slug}`,
    creator: { "@id": PERSON_ID },
    keywords: project.stack.join(", "),
    dateCreated: project.year.slice(0, 4),
    ...(project.cover.kind === "image" ? { image: `${site.url}${project.cover.src}` } : {}),
    sameAs: project.links.map((link) => link.href),
  };

  return (
    <>
      <JsonLd data={projectJsonLd} />
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.name, path: `/projects/${project.slug}` },
        ])}
      />
      <article className="container-page pt-10 md:pt-16">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" /> All projects
        </Link>

        <header className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="stagger font-mono text-xs tracking-[0.14em] text-accent uppercase">
              {project.category} · {project.year}
            </p>
            <h1 className="rise mt-4 text-4xl font-semibold tracking-[-0.035em] md:text-6xl" style={{ "--i": 1 } as CSSProperties}>
              {project.name}
            </h1>
            <p className="rise mt-5 max-w-2xl text-lg leading-relaxed text-muted" style={{ "--i": 2 } as CSSProperties}>
              {project.summary}
            </p>
          </div>

          <div className="stagger flex flex-wrap gap-3 lg:justify-end" style={{ "--i": 3 } as CSSProperties}>
            {project.links.map((link, linkIndex) => {
              const Icon = linkIcons[link.kind];
              return (
                <ButtonLink key={link.href} href={link.href} variant={linkIndex === 0 ? "primary" : "secondary"}>
                  <Icon /> {link.label}
                </ButtonLink>
              );
            })}
          </div>
        </header>

        <div className="rise mt-12" style={{ "--i": 3 } as CSSProperties}>
          <ProjectCover
            project={project}
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="rounded-3xl border border-border"
          />
        </div>

        <div className="grid grid-cols-1 gap-12 py-16 md:py-24 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <aside>
            <dl className="space-y-6 lg:sticky lg:top-24">
              <div>
                <dt className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">Role</dt>
                <dd className="mt-1.5 font-medium">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">Year</dt>
                <dd className="mt-1.5 font-medium">{project.year}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">Stack</dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface px-2.5 py-1 text-[0.8125rem]"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>

          <div className="space-y-16">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight">Overview</h2>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-muted">
                {project.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight">Highlights</h2>
              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li key={highlight.title} className="rounded-2xl border border-border bg-surface p-5">
                    <p className="flex items-center gap-2 font-medium">
                      <span className="grid size-5 place-items-center rounded-full bg-accent-soft text-accent">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {highlight.title}
                    </p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{highlight.description}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </article>

      {next && next.slug !== project.slug ? (
        <nav aria-label="Next project" className="container-page pb-20">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-border-strong md:p-8"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">Next project</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight group-hover:text-accent md:text-3xl">
                {next.name}
              </p>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-border transition-[background-color,color,border-color] group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowRight className="size-5" />
            </span>
          </Link>
        </nav>
      ) : null}

      <ContactCta />
    </>
  );
}
