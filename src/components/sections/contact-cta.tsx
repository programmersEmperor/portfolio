import { ArrowRight, Mail } from "lucide-react";
import { contactPhone, site } from "@/content/site";
import { SocialIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Section, StatusDot } from "@/components/ui/section";

export const ContactCta = () => (
  <Section className="relative overflow-hidden">
    <div aria-hidden="true" className="bg-dots mask-fade-radial absolute inset-0 -z-10" />
    <div
      aria-hidden="true"
      className="absolute -bottom-48 left-1/2 -z-10 h-80 w-3/4 -translate-x-1/2 rounded-full bg-glow blur-3xl"
    />

    <div className="gutter py-24 text-center md:py-36">
      {site.openToWork ? (
        <p className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-muted">
          <StatusDot />
          {site.availability}
        </p>
      ) : null}
      <h2 className="text-gradient mx-auto max-w-3xl pb-1 text-4xl leading-[1.06] font-medium tracking-tight md:text-6xl">
        Let&apos;s build something great together.
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
        Hiring for a senior engineer, or building a product that needs one? I&apos;d love to hear about it.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <ButtonLink href="/contact">
          Start a conversation <ArrowRight />
        </ButtonLink>
        {contactPhone ? (
          <ButtonLink href={contactPhone.whatsapp} variant="secondary">
            <SocialIcon platform="whatsapp" /> WhatsApp
          </ButtonLink>
        ) : null}
        <ButtonLink href={`mailto:${site.email}`} variant="ghost">
          <Mail /> {site.email}
        </ButtonLink>
      </div>
    </div>
  </Section>
);
