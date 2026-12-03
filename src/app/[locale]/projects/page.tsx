import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { getContent } from "@/content";
import { socials } from "@/content/site";
import { ProjectCard } from "@/components/projects/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Label } from "@/components/ui/section";

type Props = { params: Promise<{ locale: Locale }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });
  return pageMetadata({ locale, title: t("metaTitle"), description: t("metaDescription"), path: "/projects" });
};

const github = socials.find((social) => social.platform === "github");

/** Fills a 6-column grid without leaving an empty cell: thirds, with the last row stretched to fit. */
const spanFor = (index: number, count: number) => {
  const remainder = count % 3;
  const lastRowStart = count - remainder;
  if (remainder === 0 || index < lastRowStart) return "md:col-span-2";
  return remainder === 2 ? "md:col-span-3" : "md:col-span-6";
};

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ProjectsPage");
  const { projects, sideProjects } = getContent(locale);
  const [lead, ...rest] = projects;

  return (
    <>
      <PageHeader path="/projects" title={t("title")} description={t("description")} />

      <section aria-label={t("listLabel")}>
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
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">{t("moreTitle")}</h2>
            <p className="mt-2 text-muted">{t("moreDescription")}</p>
          </div>
          {github ? (
            <ButtonLink href={github.href} variant="secondary" size="sm">
              {github.handle} <ArrowUpRight className="rtl:-scale-x-100" />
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
                  <span dir="ltr">{item.stack.join(" · ")}</span>
                  <ArrowUpRight className="size-4 transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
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
