import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Code2, Globe, Package } from "lucide-react";
import type { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getContent, getProject } from "@/content";
import type { ProjectLinkKind } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { ProjectCover } from "@/components/projects/project-cover";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { PERSON_ID, absoluteUrl, breadcrumbs } from "@/lib/structured-data";
import { ContactCta } from "@/components/sections/contact-cta";
import { Label } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { routing } from "@/i18n/routing";

type Params = { locale: Locale; slug: string };
type PageProps = { params: Promise<Params> };

export const dynamicParams = false;

// Slugs are the same in every locale; Next.js combines them with the [locale] params from the layout.
export const generateStaticParams = () =>
  getContent(routing.defaultLocale).projects.map((project) => ({ slug: project.slug }));

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  const project = getProject(locale, slug);
  if (!project) return {};
  const path = `/projects/${project.slug}`;
  // Per-project share image, generated at build time by ./opengraph-image.tsx.
  return pageMetadata({
    locale,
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
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(locale, slug);
  if (!project) notFound();

  const t = await getTranslations("ProjectPage");
  const tCategories = await getTranslations("ProjectCategories");
  const { projects } = getContent(locale);
  const url = absoluteUrl(locale, `/projects/${project.slug}`);

  const index = projects.findIndex((item) => item.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    name: project.name,
    description: project.summary,
    inLanguage: locale,
    url,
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
        data={breadcrumbs(locale, [
          { name: t("home"), path: "/" },
          { name: t("projects"), path: "/projects" },
          { name: project.name, path: `/projects/${project.slug}` },
        ])}
      />
      <article>
        <div className="gutter pt-8 pb-8 md:pt-10">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:translate-x-0.5" />{" "}
            {t("allProjects")}
          </Link>
        </div>

        <header className="gutter relative grid grid-cols-1 gap-8 border-t border-border pt-12 pb-12 lg:grid-cols-[1.4fr_1fr] lg:items-end md:pt-16 md:pb-16">
          <div>
            <Label className="stagger text-accent">
              {tCategories(project.category)} · {project.year}
            </Label>
            <h1
              className="rise text-gradient mt-4 pb-1 text-4xl font-medium tracking-tight md:text-6xl"
              style={{ "--i": 1 } as CSSProperties}
            >
              {project.name}
            </h1>
            <p
              className="rise mt-5 max-w-2xl text-lg leading-relaxed text-muted"
              style={{ "--i": 2 } as CSSProperties}
            >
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

        <ProjectCover
          project={project}
          priority
          sizes="(min-width: 1248px) 1248px, 100vw"
          className="border-y border-border md:aspect-[2.4/1]"
        />

        <dl className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
          {[
            { label: t("role"), value: project.role },
            { label: t("year"), value: project.year },
            { label: t("category"), value: tCategories(project.category) },
            { label: t("stack"), value: project.stack.slice(0, 3).join(", ") },
          ].map((item) => (
            <div key={item.label} className="gutter bg-background py-5">
              <dt>
                <Label>{item.label}</Label>
              </dt>
              <dd className="mt-1.5 text-sm font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid grid-cols-1 border-t border-border lg:grid-cols-[1fr_1.4fr]">
          <div className="gutter py-12 lg:border-e lg:border-border lg:py-20">
            <h2 className="text-2xl font-medium tracking-tight">{t("overview")}</h2>
            <div className="mt-5 space-y-5 leading-relaxed text-muted">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Label className="mt-10">{t("fullStack")}</Label>
            <p className="mt-3 font-mono text-sm leading-relaxed text-muted">{project.stack.join(" / ")}</p>
          </div>

          <div className="border-t border-border lg:border-t-0">
            <h2 className="gutter pt-12 pb-6 text-2xl font-medium tracking-tight lg:pt-20">{t("highlights")}</h2>
            <ol className="divide-y divide-border border-t border-border">
              {project.highlights.map((highlight, index) => (
                <li key={highlight.title} className="gutter grid grid-cols-[2rem_1fr] gap-4 py-7">
                  <span className="pt-0.5 font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium">{highlight.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{highlight.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </article>

      {next && next.slug !== project.slug ? (
        <nav aria-label={t("nextProject")} className="border-t border-border">
          <Link
            href={`/projects/${next.slug}`}
            className="group gutter flex items-center justify-between gap-6 py-10 transition-colors hover:bg-surface md:py-14"
          >
            <div>
              <Label>{t("nextProject")}</Label>
              <p className="mt-3 text-3xl font-medium tracking-tight md:text-5xl">{next.name}</p>
            </div>
            <ArrowRight className="size-6 shrink-0 text-subtle transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-foreground rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </Link>
        </nav>
      ) : null}

      <ContactCta />
    </>
  );
}
