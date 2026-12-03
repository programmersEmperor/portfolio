import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/content";
import { marqueeTech, site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Label, StatusDot } from "@/components/ui/section";
import portrait from "../../../public/images/portrait.jpg";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

const nowrap = (chunks: ReactNode) => <span className="whitespace-nowrap">{chunks}</span>;

export const Hero = () => {
  const t = useTranslations("Hero");
  const tSite = useTranslations("Site");

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-dots mask-fade-radial absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-48 left-1/2 -z-10 h-96 w-4/5 -translate-x-1/2 rounded-full bg-glow blur-3xl"
      />

      <div className="gutter pt-16 text-center md:pt-24">
        <div className="stagger flex justify-center" style={step(0)}>
          {site.openToWork ? (
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/60 py-1 px-3 text-[0.8125rem] text-muted backdrop-blur-sm transition-colors duration-150 hover:text-foreground"
            >
              <StatusDot />
              {tSite("availability")}
              <ArrowRight className="size-3.5 text-subtle transition-transform duration-150 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Link>
          ) : (
            <Label>{tSite("role")}</Label>
          )}
        </div>

        <h1
          className="rise text-gradient mx-auto mt-8 max-w-4xl pb-2 text-[2.5rem] leading-[1.04] font-medium tracking-tight sm:text-6xl lg:text-[4.5rem]"
          style={step(1)}
        >
          {t.rich("headline", { nowrap })}
        </h1>

        <p className="rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted" style={step(2)}>
          {t("intro")}
        </p>

        <div className="stagger mt-9 flex flex-wrap items-center justify-center gap-3" style={step(3)}>
          <ButtonLink href="/projects">
            {t("viewWork")} <ArrowRight className="rtl:-scale-x-100" />
          </ButtonLink>
          {site.resume ? (
            <ButtonLink href={site.resume} variant="secondary">
              <FileText /> {t("resume")}
            </ButtonLink>
          ) : (
            <ButtonLink href="/about" variant="secondary">
              {t("aboutMe")}
            </ButtonLink>
          )}
        </div>
      </div>

      <div className="gutter mt-16 pb-0 md:mt-20">
        <ProfilePanel />
      </div>

      <TechGrid />
    </section>
  );
};

const ProfilePanel = () => {
  const t = useTranslations("Hero");
  const tSite = useTranslations("Site");
  const { certifications, experience, impactBars } = getContent(useLocale());
  const latest = experience[0];
  const aws = certifications[0];
  const rows: readonly { label: string; value: string }[] = [
    { label: t("basedIn"), value: tSite("location") },
    { label: t("latest"), value: `${latest?.roles[0]?.title} · ${latest?.company}` },
    { label: t("led"), value: t("ledValue") },
    { label: t("coFounded"), value: "MaskAPI" },
    { label: t("certified"), value: aws?.shortName ? `AWS ${aws.shortName}` : tSite("credential") },
  ];

  return (
    <div
      className="edge-highlight rise overflow-hidden rounded-t-2xl border border-b-0 border-border-strong bg-surface text-start shadow-2xl shadow-black/20"
      style={step(4)}
    >
      <div dir="ltr" className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 md:px-5">
        <p className="flex min-w-0 items-center gap-2 font-mono text-xs text-subtle">
          <span aria-hidden="true" className="size-2 rounded-full bg-border-strong" />
          <span className="truncate">
            mutasim / <span className="text-foreground">overview</span>
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,19rem)_1fr]">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border md:aspect-auto md:min-h-80 md:border-e md:border-b-0">
          <Image
            src={portrait}
            alt={t("portraitAlt", { name: tSite("name") })}
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 304px, calc(100vw - 40px)"
            className="img-outline h-full w-full object-cover object-[50%_25%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>

        <div className="flex flex-col">
          <div className="border-b border-border px-5 py-5 md:px-7">
            <p className="text-xl font-medium tracking-tight">{tSite("name")}</p>
            <p className="mt-1 text-sm text-muted">{tSite("role")}</p>
          </div>

          <dl className="divide-y divide-border">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-4 px-5 py-2.5 text-sm md:px-7">
                <dt className="text-subtle">{row.label}</dt>
                <dd className="truncate">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto border-t border-border px-5 py-5 md:px-7">
            <Label className="mb-3">{t("measuredImpact")}</Label>
            <ul className="space-y-2.5">
              {impactBars.map((bar, index) => (
                <li key={bar.label} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-3 text-xs">
                  <span className="truncate text-muted">{bar.label}</span>
                  <span className="relative h-1.5 overflow-hidden rounded-full bg-surface-muted">
                    <span
                      className="absolute inset-y-0 start-0 origin-left animate-grow rtl:origin-right rounded-full bg-accent"
                      style={{ width: `${bar.after}%`, animationDelay: `${600 + index * 120}ms` }}
                    />
                  </span>
                  <span className="text-end font-mono text-foreground tabular-nums">
                    <bdi dir="ltr">{bar.change}</bdi>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const TechGrid = () => (
  <div className="border-t border-border-strong">
    <ul className="grid grid-cols-3 gap-px bg-border md:grid-cols-6" aria-label={useTranslations("Hero")("toolkit")}>
      {marqueeTech.map((tech) => (
        <li
          key={tech}
          className="bg-background px-3 py-5 text-center font-mono text-xs text-muted transition-colors duration-150 hover:text-foreground"
        >
          {tech}
        </li>
      ))}
    </ul>
  </div>
);
