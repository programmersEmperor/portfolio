import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ExperienceTimeline } from "./experience-timeline";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Em, Eyebrow, Section } from "@/components/ui/section";
import portrait from "../../../public/images/portrait-green-suit.jpg";

export const AboutPreview = () => (
  <Section id="about">
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
      <Reveal className="lg:sticky lg:top-24 lg:self-start">
        <Eyebrow>About</Eyebrow>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-[2.75rem] md:leading-[1.1]">
          Engineer, team lead, <Em>co-founder.</Em>
        </h2>
        <p className="mt-5 leading-relaxed text-muted">
          I started as a freelancer in 2022, grew from junior to senior engineer at WaslAfaq, led a team of
          five, co-founded MaskAPI, and most recently built AI-powered talent features at Lumofy.
        </p>
        <div className="relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-3xl border border-border lg:block">
          <Image
            src={portrait}
            alt="Mutasim in a green suit, arms crossed, in front of a bookshelf"
            placeholder="blur"
            sizes="352px"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <ButtonLink href="/about" variant="secondary" size="sm" className="mt-8">
          More about me <ArrowRight />
        </ButtonLink>
      </Reveal>

      <div>
        <p className="mb-6 font-mono text-xs tracking-[0.14em] text-subtle uppercase">Experience</p>
        <ExperienceTimeline compact />
      </div>
    </div>
  </Section>
);
