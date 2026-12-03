import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ExperienceTimeline } from "./experience-timeline";
import { ButtonLink } from "@/components/ui/button";
import { Label, Section } from "@/components/ui/section";

export const AboutPreview = () => {
  const t = useTranslations("AboutPreview");

  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,24rem)_1fr]">
        <div className="gutter pt-16 pb-10 lg:border-e lg:border-border lg:py-24">
          <div className="lg:sticky lg:top-24">
            <Label className="text-accent">{t("label")}</Label>
            <h2 className="mt-5 text-3xl leading-[1.12] font-medium tracking-tight md:text-4xl">{t("title")}</h2>
            <p className="mt-5 leading-relaxed text-muted">{t("body")}</p>
            <ButtonLink href="/about" variant="secondary" size="sm" className="mt-8">
              {t("more")} <ArrowRight className="rtl:-scale-x-100" />
            </ButtonLink>
          </div>
        </div>

        <ExperienceTimeline compact className="border-t border-border lg:border-t-0" />
      </div>
    </Section>
  );
};
