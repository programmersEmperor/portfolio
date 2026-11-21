import Image from "next/image";
import { ArrowUpRight, CalendarCheck, ShieldCheck } from "lucide-react";
import { certifications } from "@/content/experience";
import type { Certification } from "@/content/types";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Em, Section, SectionHeading } from "@/components/ui/section";

export const Certifications = () => (
  <Section id="certifications">
    <SectionHeading
      eyebrow="Certification"
      title={
        <>
          Cloud architecture, <Em>verified.</Em>
        </>
      }
      description="Certified by Amazon Web Services to design systems that are secure, resilient, performant and cost-efficient."
    />

    <ul className="space-y-4">
      {certifications.map((certification) => (
        <li key={certification.name}>
          <Reveal>
            <CertificationCard certification={certification} />
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);

const CertificationCard = ({ certification }: { certification: Certification }) => (
  <article className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-border bg-surface p-6 md:grid-cols-[16rem_1fr] md:gap-12 md:p-10">
    <div
      aria-hidden="true"
      className="absolute top-1/2 -left-24 size-96 -translate-y-1/2 rounded-full bg-accent/15 blur-[90px]"
    />

    <div className="relative mx-auto w-44 md:w-full">
      <Image
        src={certification.badge.src}
        alt={certification.badge.alt}
        width={245}
        height={283}
        unoptimized
        className="h-auto w-full drop-shadow-[0_20px_40px_rgba(37,56,214,0.35)] transition-transform duration-500 hover:scale-[1.03] hover:-rotate-2"
      />
    </div>

    <div className="relative">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success/12 px-2.5 py-1 text-xs font-medium text-success">
          <ShieldCheck className="size-3.5" aria-hidden="true" /> Active
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted">
          <CalendarCheck className="size-3.5" aria-hidden="true" />
          {certification.issued}
          {certification.expires ? ` – ${certification.expires}` : null}
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">{certification.name}</h3>
      <p className="mt-1.5 text-muted">Issued by {certification.issuer}</p>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted">{certification.description}</p>

      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Exam domains">
        {certification.domains.map((domain) => (
          <li
            key={domain}
            className="rounded-full border border-border bg-surface-muted px-3 py-1 text-[0.8125rem]"
          >
            {domain}
          </li>
        ))}
      </ul>

      {certification.verifyUrl ? (
        <ButtonLink href={certification.verifyUrl} variant="secondary" size="sm" className="mt-8">
          Verify on Credly <ArrowUpRight />
        </ButtonLink>
      ) : null}
    </div>
  </article>
);
