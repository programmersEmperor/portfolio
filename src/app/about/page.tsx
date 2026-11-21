import { pageMetadata } from "@/lib/metadata";
import { profilePage } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import Image from "next/image";
import { Award, FileText, GraduationCap, Languages, MapPin } from "lucide-react";
import { education } from "@/content/experience";
import { site } from "@/content/site";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { Expertise } from "@/components/sections/expertise";
import { Certifications } from "@/components/sections/certifications";
import { TestimonialsPreview } from "@/components/sections/testimonials-preview";
import { ContactCta } from "@/components/sections/contact-cta";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Em, Section, SectionHeading } from "@/components/ui/section";
import portrait from "../../../public/images/portrait-green-suit.jpg";
import team from "../../../public/images/team-waslafaq-2023.jpg";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Background, experience, education and certifications of Mutasim Al-Mualimi, Senior Full-Stack Software Engineer and AWS Certified Solutions Architect based in Riyadh.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePage("/about", "About Mutasim Al-Mualimi")} />
      <PageHeader
        eyebrow="About me"
        title={
          <>
            I turn ambitious ideas into <Em>dependable</Em> software.
          </>
        }
      >
        {site.resume ? (
          <ButtonLink href={site.resume}>
            <FileText /> View résumé
          </ButtonLink>
        ) : null}
      </PageHeader>

      <section className="container-page grid grid-cols-1 gap-10 pb-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border sm:aspect-[2/3]">
          <Image
            src={portrait}
            alt={`${site.name} in a green suit, arms crossed, in front of a bookshelf`}
            priority
            placeholder="blur"
            sizes="(min-width: 1152px) 470px, (min-width: 1024px) 40vw, calc(100vw - 40px)"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="space-y-5 text-lg leading-relaxed text-muted lg:pt-4">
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

          <dl className="grid grid-cols-1 gap-4 border-t border-border pt-6 text-base sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <dt className="flex items-center gap-1.5 font-mono text-xs tracking-wider text-subtle uppercase">
                <GraduationCap className="size-3.5" aria-hidden="true" /> Degree
              </dt>
              <dd className="mt-1.5 text-foreground">B.Sc. Computer Science</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 font-mono text-xs tracking-wider text-subtle uppercase">
                <Award className="size-3.5" aria-hidden="true" /> Certified
              </dt>
              <dd className="mt-1.5 text-foreground">AWS Solutions Architect</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 font-mono text-xs tracking-wider text-subtle uppercase">
                <Languages className="size-3.5" aria-hidden="true" /> Languages
              </dt>
              <dd className="mt-1.5 text-foreground">English, Arabic</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 font-mono text-xs tracking-wider text-subtle uppercase">
                <MapPin className="size-3.5" aria-hidden="true" /> Based in
              </dt>
              <dd className="mt-1.5 text-foreground">
                {site.location.city}, {site.location.country}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <Em>worked.</Em>
            </>
          }
        />
        <ExperienceTimeline />
      </Section>

      <TestimonialsPreview />

      <Expertise />

      <Certifications />

      <Section className="pt-0 md:pt-0">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-border bg-surface p-6 md:p-8">
            <h2 className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">Education</h2>
            <ul className="mt-5 space-y-4">
              {education.map((item) => (
                <li key={item.institution} className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold tracking-tight">{item.credential}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {item.institution} · {item.period}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <figure className="h-full overflow-hidden rounded-3xl border border-border bg-surface">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[calc(100%-3.25rem)]">
                <Image
                  src={team}
                  alt="Mutasim with the WaslAfaq team celebrating the new year in the office"
                  placeholder="blur"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 py-4 text-sm text-muted">With the WaslAfaq team, 2023.</figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
