import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/content";
import type { Certification } from "@/content/types";
import { ButtonLink } from "@/components/ui/button";
import { Label, Section, StatusDot } from "@/components/ui/section";

export const Certifications = () => {
  const { certifications } = getContent(useLocale());

  return (
    <Section id="certifications">
      <ul className="divide-y divide-border">
        {certifications.map((certification) => (
          <li key={certification.name}>
            <CertificationRow certification={certification} />
          </li>
        ))}
      </ul>
    </Section>
  );
};

const CertificationRow = ({ certification }: { certification: Certification }) => {
  const t = useTranslations("Certifications");

  return (
    <article className="grid grid-cols-1 md:grid-cols-[18rem_1fr]">
      <div className="relative grid place-items-center overflow-hidden border-b border-border bg-surface-muted/40 px-6 py-10 md:border-e md:border-b-0">
        <div aria-hidden="true" className="bg-dots mask-fade-radial absolute inset-0" />
        <Image
          src={certification.badge.src}
          alt={certification.badge.alt}
          width={245}
          height={283}
          unoptimized
          className="relative h-auto w-32 transition-transform duration-500 ease-out hover:scale-[1.04] md:w-40"
        />
      </div>

      <div className="gutter py-9 md:py-12">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-success">
            <StatusDot /> {t("active")}
          </span>
          <Label>
            {certification.issued}
            {certification.expires ? ` – ${certification.expires}` : null}
          </Label>
        </p>

        <h2 className="mt-4 max-w-xl text-2xl leading-tight font-medium tracking-tight md:text-3xl">
          {certification.name}
        </h2>
        <p className="mt-2 text-sm text-subtle">{t("issuedBy", { issuer: certification.issuer })}</p>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">{certification.description}</p>

        <ul className="mt-6 grid max-w-xl grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2" aria-label={t("domains")}>
          {certification.domains.map((domain) => (
            <li key={domain} className="flex items-center gap-2.5">
              <Check className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
              {domain}
            </li>
          ))}
        </ul>

        {certification.verifyUrl ? (
          <ButtonLink href={certification.verifyUrl} variant="secondary" size="sm" className="mt-8">
            {t("verify")} <ArrowUpRight className="rtl:-scale-x-100" />
          </ButtonLink>
        ) : null}
      </div>
    </article>
  );
};
