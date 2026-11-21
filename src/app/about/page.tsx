import { pageMetadata } from "@/lib/metadata";
import { profilePage } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import Image from "next/image";
import { FileText, GraduationCap } from "lucide-react";
import { education } from "@/content/experience";
import { site } from "@/content/site";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { Expertise } from "@/components/sections/expertise";
import { Certifications } from "@/components/sections/certifications";
import { TestimonialsPreview } from "@/components/sections/testimonials-preview";
import { ContactCta } from "@/components/sections/contact-cta";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Label, Section, SectionHeading } from "@/components/ui/section";
import portrait from "../../../public/images/portrait-green-suit.jpg";
import team from "../../../public/images/team-waslafaq-2023.jpg";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Background, experience, education and certifications of Mutasim Al-Mualimi, Senior Full-Stack Software Engineer and AWS Certified Solutions Architect based in Riyadh.",
  path: "/about",
});

export default function AboutPage() {
  const facts = [
    { label: "Degree", value: "B.Sc. Computer Science" },
    { label: "Certified", value: "AWS Solutions Architect" },
    { label: "Languages", value: "English, Arabic" },
    { label: "Based in", value: `${site.location.city}, ${site.location.country}` },
  ];

  return (
    <>
      <JsonLd data={profilePage("/about", "About Mutasim Al-Mualimi")} />
      <PageHeader path="/about" title="I turn ambitious ideas into dependable software.">
        {site.resume ? (
          <ButtonLink href={site.resume}>
            <FileText /> View résumé
          </ButtonLink>
        ) : null}
      </PageHeader>

      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,26rem)_1fr]">
        <div className="gutter py-10 lg:border-r lg:border-border lg:py-16">
          <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-xl lg:sticky lg:top-24 lg:max-w-none">
            <Image
              src={portrait}
              alt={`${site.name} in a green suit, arms crossed, in front of a bookshelf`}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 416px, (min-width: 424px) 384px, calc(100vw - 40px)"
              className="img-outline h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="gutter space-y-5 py-10 text-lg leading-relaxed text-muted lg:py-16">
          <p>
            I&apos;m a <strong className="font-medium text-foreground">{site.role}</strong> and{" "}
            <strong className="font-medium text-foreground">{site.credential}</strong> with more than four
            years of experience building B2B SaaS platforms with React, Next.js, Node.js and Express.
          </p>
          <p>
            I started freelancing in 2022, then spent three years at WaslAfaq, growing from junior developer to
            senior engineer. There I led a team of five, moved our systems to serverless — cutting operating
            costs by 45% — and introduced the CI/CD, Agile and code-review practices that helped the team ship
            faster.
          </p>
          <p>
            Alongside that I co-founded <strong className="font-medium text-foreground">MaskAPI</strong>, a
            platform for building and launching APIs in minutes. Most recently at{" "}
            <strong className="font-medium text-foreground">Lumofy</strong>, I built AI-powered performance and
            skill-management features used by organizations to grow their people.
          </p>
          <p>
            I care about clean architecture, performance you can measure, and leaving codebases better than I
            found them — and about helping the engineers around me grow.
          </p>

          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border text-base sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-background px-5 py-4">
                <dt>
                  <Label>{fact.label}</Label>
                </dt>
                <dd className="mt-1.5 text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section>
        <SectionHeading title="Where I've worked." />
        <ExperienceTimeline className="border-t border-border" />
      </Section>

      <TestimonialsPreview />

      <Expertise />

      <Certifications />

      <Section>
        <div className="grid grid-cols-1 gap-px bg-border lg:grid-cols-2">
          <div className="gutter bg-background py-10 md:py-12">
            <Label>Education</Label>
            <ul className="mt-6 space-y-5">
              {education.map((item) => (
                <li key={item.institution} className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border-strong bg-surface text-muted">
                    <GraduationCap className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium tracking-tight">{item.credential}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {item.institution} · {item.period}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <figure className="bg-background">
            <div className="relative aspect-[16/10]">
              <Image
                src={team}
                alt="Mutasim with the WaslAfaq team celebrating the new year in the office"
                placeholder="blur"
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                className="img-outline object-cover"
              />
            </div>
            <figcaption className="gutter border-t border-border py-3 font-mono text-xs text-subtle">
              With the WaslAfaq team, 2023.
            </figcaption>
          </figure>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
