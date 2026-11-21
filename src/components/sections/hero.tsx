import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowRight, FileText, MapPin } from "lucide-react";
import { site, socials } from "@/content/site";
import { certifications, experience } from "@/content/experience";
import { ButtonLink } from "@/components/ui/button";
import { Em } from "@/components/ui/section";
import { SocialIcon } from "@/components/icons";
import portrait from "../../../public/images/portrait.jpg";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export const Hero = () => {
  const latest = experience[0];

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute top-[-20%] left-1/2 -z-10 h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
      />

      <div className="container-page grid grid-cols-1 items-center gap-14 pt-12 pb-20 md:pt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pb-28">
        <div>
          <div className="stagger flex flex-wrap items-center gap-2" style={step(0)}>
            {site.openToWork ? (
              <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 py-1 pr-3.5 pl-2 text-[0.8125rem] text-muted shadow-sm backdrop-blur">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-pulse-dot rounded-full bg-success" />
                  <span className="relative size-2 rounded-full bg-success" />
                </span>
                {site.availability}
              </p>
            ) : null}
            <p className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 py-1 pr-3.5 pl-2.5 text-[0.8125rem] text-muted shadow-sm backdrop-blur">
              <MapPin className="size-3.5" aria-hidden="true" />
              {site.location.city}, {site.location.country}
            </p>
          </div>

          <h1
            className="rise mt-7 text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]"
            style={step(1)}
          >
            Hi, I&apos;m Mutasim.
            <br />
            I build <Em>scalable,</Em> <span className="whitespace-nowrap">AI-powered</span> SaaS products.
          </h1>

          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={step(2)}>
            {site.intro}
          </p>

          <div className="stagger mt-9 flex flex-wrap items-center gap-3" style={step(3)}>
            <ButtonLink href="/projects">
              View my work <ArrowRight />
            </ButtonLink>
            {site.resume ? (
              <ButtonLink href={site.resume} variant="secondary">
                <FileText /> View résumé
              </ButtonLink>
            ) : null}
          </div>

          <ul className="stagger mt-10 flex items-center gap-1" style={step(4)} aria-label="Social profiles">
            {socials
              .filter((social) => social.platform !== "phone")
              .map((social) => (
              <li key={social.platform}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  {...(social.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
                >
                  <SocialIcon platform={social.platform} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rise relative mx-auto w-full max-w-sm lg:max-w-none" style={step(2)}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-surface-muted shadow-2xl shadow-foreground/10">
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 460px, (min-width: 424px) 384px, calc(100vw - 40px)"
              className="h-full w-full object-cover object-[50%_30%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/35 px-4 py-3 text-white backdrop-blur-md">
              <div className="min-w-0">
                <p className="text-[0.6875rem] tracking-wider text-white/70 uppercase">Most recently</p>
                <p className="truncate text-sm font-medium">
                  {latest?.roles[0]?.title} · {latest?.company}
                </p>
              </div>
              <span className="font-mono text-xs text-white/70">{latest?.period.split("–")[1]?.trim()}</span>
            </div>
          </div>

          <AwsBadgeChip />
        </div>
      </div>
    </section>
  );
};

const AwsBadgeChip = () => {
  const aws = certifications[0];
  if (!aws) return null;

  const content = (
    <>
      <Image src={aws.badge.src} alt="" width={32} height={37} unoptimized className="h-9 w-auto" />
      <span className="leading-tight">
        <span className="block text-[0.6875rem] text-muted">AWS Certified</span>
        <span className="block text-sm font-semibold">{aws.shortName}</span>
      </span>
      {aws.verifyUrl ? <span className="sr-only"> — verify on Credly</span> : null}
    </>
  );

  const className =
    "absolute -top-4 -left-4 flex items-center gap-2.5 rounded-2xl border border-border bg-surface py-2 pr-4 pl-2.5 shadow-lg transition-transform duration-300 sm:-left-8";

  return aws.verifyUrl ? (
    <a
      href={aws.verifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} hover:-translate-y-0.5`}
    >
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
};
