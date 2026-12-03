import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/content";
import { ProjectCard } from "@/components/projects/project-card";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";

export const FeaturedProjects = () => {
  const t = useTranslations("FeaturedProjects");
  const { projects } = getContent(useLocale());
  const [lead, ...rest] = projects.filter((project) => project.featured);

  return (
    <Section id="work">
      <SectionHeading
        title={t("title")}
        accent={t("accent")}
        action={
          <ButtonLink href="/projects" variant="secondary" size="sm">
            {t("allProjects")} <ArrowRight className="rtl:-scale-x-100" />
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
