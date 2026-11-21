import { ArrowRight } from "lucide-react";
import { ExperienceTimeline } from "./experience-timeline";
import { ButtonLink } from "@/components/ui/button";
import { Label, Section } from "@/components/ui/section";

export const AboutPreview = () => (
  <Section id="about">
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,24rem)_1fr]">
      <div className="gutter pt-16 pb-10 lg:border-r lg:border-border lg:py-24">
        <div className="lg:sticky lg:top-24">
          <Label className="text-accent">Experience</Label>
          <h2 className="mt-5 text-3xl leading-[1.12] font-medium tracking-tight md:text-4xl">
            Engineer, team lead, co-founder.
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            I started as a freelancer in 2022, grew from junior to senior engineer at WaslAfaq, led a team of
            five, co-founded MaskAPI, and most recently built AI-powered talent features at Lumofy.
          </p>
          <ButtonLink href="/about" variant="secondary" size="sm" className="mt-8">
            More about me <ArrowRight />
          </ButtonLink>
        </div>
      </div>

      <ExperienceTimeline compact className="border-t border-border lg:border-t-0" />
    </div>
  </Section>
);
