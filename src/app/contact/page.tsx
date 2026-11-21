import { pageMetadata } from "@/lib/metadata";
import { MapPin, Plus } from "lucide-react";
import { faqs } from "@/content/faqs";
import { contactPhone, site, socials } from "@/content/site";
import { buttonStyles } from "@/components/ui/button";
import { SocialIcon } from "@/components/icons";
import { PageHeader } from "@/components/ui/page-header";
import { Label, Section, StatusDot } from "@/components/ui/section";
import { ContactForm } from "./contact-form";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Mutasim Al-Mualimi about senior engineering roles, contracts or collaborations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        path="/contact"
        title="Let's talk about your next product."
        description="Tell me what you're building, the role you're hiring for, or where you're stuck. I usually reply within one or two working days."
      />

      <section className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr]">
        <div className="gutter py-10 md:py-14 lg:border-r lg:border-border">
          <h2 className="text-xl font-medium tracking-tight">Send a message</h2>
          <p className="mt-1.5 mb-8 text-[0.9375rem] text-muted">It goes straight to my inbox.</p>
          <ContactForm />
        </div>

        <div className="order-first flex flex-col border-b border-border lg:order-none lg:border-b-0">
          <div className="gutter py-8 md:py-10">
            {site.openToWork ? (
              <>
                <p className="inline-flex items-center gap-2.5 text-sm font-medium">
                  <StatusDot />
                  {site.availability}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  Senior full-stack or frontend roles, remote or on-site, and selected freelance projects.
                </p>
              </>
            ) : (
              <>
                <p className="inline-flex items-center gap-2.5 text-sm font-medium">
                  <span className="size-2 rounded-full bg-subtle" />
                  Not looking for new roles right now
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  I&apos;m always happy to connect with other engineers and hear about interesting products.
                </p>
              </>
            )}
            <p className="mt-5 flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4 text-subtle" aria-hidden="true" />
              Based in {site.location.city}, {site.location.country}
            </p>
            {contactPhone ? (
              <a
                href={contactPhone.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: "secondary", className: "mt-6 w-full" })}
              >
                <SocialIcon platform="whatsapp" /> Message me on WhatsApp
              </a>
            ) : null}
          </div>

          <ul className="divide-y divide-border border-t border-border">
            {socials.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.href}
                  {...(social.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group gutter flex items-center gap-4 py-4 transition-colors hover:bg-surface"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border-strong text-muted transition-colors group-hover:text-foreground">
                    <SocialIcon platform={social.platform} className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{social.label}</span>
                    <span className="block truncate font-mono text-xs text-subtle">{social.handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr]">
          <div className="gutter pt-16 pb-6 lg:py-24 lg:border-r lg:border-border">
            <Label className="text-accent">FAQ</Label>
            <h2 className="mt-5 text-3xl leading-[1.12] font-medium tracking-tight md:text-4xl">
              Frequently asked questions.
            </h2>
          </div>
          <div className="divide-y divide-border border-t border-border lg:border-t-0">
            {faqs.map((faq) => (
              <details key={faq.question} className="group gutter py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium">
                  {faq.question}
                  <Plus
                    aria-hidden="true"
                    className="size-4 shrink-0 text-subtle transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 pr-10 leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
