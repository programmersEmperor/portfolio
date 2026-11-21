import { ArrowRight, Mail } from "lucide-react";
import { contactPhone, site } from "@/content/site";
import { SocialIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Em } from "@/components/ui/section";

export const ContactCta = () => (
  <section className="container-page pb-20 md:pb-28">
    <Reveal>
      <div className="relative overflow-hidden rounded-[2rem] bg-foreground px-6 py-16 text-center text-background md:px-12 md:py-24">
        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40 invert" />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent/40 blur-[100px]"
        />
        <div className="relative mx-auto max-w-2xl">
          {site.openToWork ? (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-background/15 px-3 py-1 text-[0.8125rem] text-background/70">
              <span className="size-1.5 rounded-full bg-success" />
              {site.availability}
            </p>
          ) : null}
          <h2 className="text-4xl font-semibold tracking-[-0.03em] md:text-6xl">
            Let&apos;s build something <Em>great</Em> together.
          </h2>
          <p className="mt-5 text-lg text-background/70">
            Hiring for a senior engineer, or building a product that needs one? I&apos;d love to hear about it.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" className="bg-background text-foreground hover:bg-background/90 dark:hover:bg-background/90">
              Start a conversation <ArrowRight />
            </ButtonLink>
            {contactPhone ? (
              <ButtonLink
                href={contactPhone.whatsapp}
                variant="secondary"
                className="border-background/20 bg-transparent text-background hover:border-background/40 hover:bg-background/10"
              >
                <SocialIcon platform="whatsapp" /> WhatsApp
              </ButtonLink>
            ) : null}
            <ButtonLink
              href={`mailto:${site.email}`}
              variant="ghost"
              className="text-background/80 hover:bg-background/10 hover:text-background"
            >
              <Mail /> {site.email}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);
