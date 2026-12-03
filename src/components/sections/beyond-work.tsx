import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/content";
import { socials } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { SocialIcon } from "@/components/icons";
import { Spotlight } from "@/components/ui/spotlight";
import { Label, Section, SectionHeading } from "@/components/ui/section";

const youtube = socials.find((social) => social.platform === "youtube");

export const BeyondWork = () => {
  const t = useTranslations("BeyondWork");
  const { projects } = getContent(useLocale());
  const packages = projects.filter((project) => project.category === "Open source");

  return (
    <Section>
      <SectionHeading title={t("title")} accent={t("accent")} />

      <div className="grid grid-cols-1 gap-px border-t border-border bg-border lg:grid-cols-[1.5fr_1fr]">
        <div className="bg-background">
          <div className="flex items-center gap-2 border-b border-border px-5 py-3 md:px-8">
            <span aria-hidden="true" className="size-2 rounded-full bg-border-strong" />
            <Label>{t("npm")}</Label>
          </div>
          <ul className="divide-y divide-border">
            {packages.map((pkg) => (
              <li key={pkg.slug}>
                <Link
                  href={`/projects/${pkg.slug}`}
                  className="group flex items-start justify-between gap-6 px-5 py-6 transition-colors hover:bg-surface md:px-8"
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-sm">
                      <bdi dir="ltr">
                        <span className="text-subtle select-none">$ </span>npm i{" "}
                        <span className="text-accent">{pkg.name}</span>
                      </bdi>
                    </p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{pkg.summary}</p>
                  </div>
                  <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-subtle transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {youtube ? (
          <Spotlight className="spotlight bg-background">
            <a
              href={youtube.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-72 flex-col justify-between px-5 py-8 md:px-8"
            >
              <span className="grid size-10 place-items-center rounded-lg border border-border-strong bg-surface text-foreground">
                <SocialIcon platform="youtube" className="size-5" />
              </span>
              <div className="mt-10">
                <Label>{t("youtube")}</Label>
                <p className="mt-3 text-2xl font-medium tracking-tight">{t("channel")}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{t("channelDescription")}</p>
                <p className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                  <bdi dir="ltr">{youtube.handle}</bdi>
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                </p>
              </div>
            </a>
          </Spotlight>
        ) : null}
      </div>
    </Section>
  );
};
