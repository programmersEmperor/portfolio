import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { FileText, GraduationCap } from "lucide-react";
import type { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { profilePage } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { getContent } from "@/content";
import { site } from "@/content/site";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { Expertise } from "@/components/sections/expertise";
import { Certifications } from "@/components/sections/certifications";
import { TestimonialsPreview } from "@/components/sections/testimonials-preview";
import { ContactCta } from "@/components/sections/contact-cta";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Label, Section, SectionHeading } from "@/components/ui/section";
import portrait from "../../../../public/images/portrait-green-suit.jpg";
import team from "../../../../public/images/team-waslafaq-2023.jpg";

type Props = { params: Promise<{ locale: Locale }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AboutPage" });
  return pageMetadata({ locale, title: t("metaTitle"), description: t("metaDescription"), path: "/about" });
};

const strong = (chunks: ReactNode) => <strong className="font-medium text-foreground">{chunks}</strong>;

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("AboutPage");
  const tSite = await getTranslations("Site");
  const { education } = getContent(locale);

  const facts = [
    { label: t("degree"), value: t("degreeValue") },
    { label: t("certified"), value: t("certifiedValue") },
    { label: t("languages"), value: t("languagesValue") },
    { label: t("basedIn"), value: tSite("location") },
  ];

  return (
    <>
      <JsonLd data={profilePage(locale, "/about", t("jsonLdName"))} />
      <PageHeader path="/about" title={t("title")}>
        {site.resume ? (
          <ButtonLink href={site.resume}>
            <FileText /> {t("viewResume")}
          </ButtonLink>
        ) : null}
      </PageHeader>

      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,26rem)_1fr]">
        <div className="gutter py-10 lg:border-e lg:border-border lg:py-16">
          <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-xl lg:sticky lg:top-24 lg:max-w-none">
            <Image
              src={portrait}
              alt={t("portraitAlt", { name: tSite("name") })}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 416px, (min-width: 424px) 384px, calc(100vw - 40px)"
              className="img-outline h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="gutter space-y-5 py-10 text-lg leading-relaxed text-muted lg:py-16">
          <p>{t.rich("bio1", { strong, role: tSite("role"), credential: tSite("credential") })}</p>
          <p>{t("bio2")}</p>
          <p>{t.rich("bio3", { strong })}</p>
          <p>{t("bio4")}</p>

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
        <SectionHeading title={t("workedTitle")} />
        <ExperienceTimeline className="border-t border-border" />
      </Section>

      <TestimonialsPreview />

      <Expertise />

      <Certifications />

      <Section>
        <div className="grid grid-cols-1 gap-px bg-border lg:grid-cols-2">
          <div className="gutter bg-background py-10 md:py-12">
            <Label>{t("education")}</Label>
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
                alt={t("teamAlt")}
                placeholder="blur"
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                className="img-outline object-cover"
              />
            </div>
            <figcaption className="gutter border-t border-border py-3 font-mono text-xs text-subtle">
              {t("teamCaption")}
            </figcaption>
          </figure>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
