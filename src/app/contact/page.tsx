import { pageMetadata } from "@/lib/metadata";
import { MapPin, Plus } from "lucide-react";
import { faqs } from "@/content/faqs";
import { contactPhone, site, socials } from "@/content/site";
import { buttonStyles } from "@/components/ui/button";
import { SocialIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { Em, Section } from "@/components/ui/section";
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
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about your <Em>next</Em> product.
          </>
        }
        description="Tell me what you're building, the role you're hiring for, or where you're stuck. I usually reply within one or two working days."
      />

      <section className="container-page grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Reveal className="rounded-3xl border border-border bg-surface p-6 md:p-10">
          <h2 className="text-xl font-semibold tracking-tight">Send a message</h2>
          <p className="mt-1.5 mb-8 text-[0.9375rem] text-muted">It goes straight to my inbox.</p>
          <ContactForm />
        </Reveal>

        <Reveal className="order-first flex flex-col gap-6 lg:order-none">
          <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
            {site.openToWork ? (
              <>
                <p className="inline-flex items-center gap-2 text-sm font-medium">
                  <span className="relative flex size-2">
                    <span className="absolute inset-0 animate-pulse-dot rounded-full bg-success" />
                    <span className="relative size-2 rounded-full bg-success" />
                  </span>
                  {site.availability}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  Senior full-stack or frontend roles, remote or on-site, and selected freelance projects.
                </p>
              </>
            ) : (
              <>
                <p className="inline-flex items-center gap-2 text-sm font-medium">
                  <span className="size-2 rounded-full bg-subtle" />
                  Not looking for new roles right now
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  I&apos;m always happy to connect with other engineers and hear about interesting products.
                </p>
              </>
            )}
            <p className="mt-5 flex items-center gap-2 border-t border-border pt-5 text-sm">
              <MapPin className="size-4 text-subtle" aria-hidden="true" />
              Based in {site.location.city}, {site.location.country}
            </p>
            {contactPhone ? (
              <a
                href={contactPhone.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({
                  className:
                    "mt-6 w-full bg-[#25d366] text-[#0b141a] shadow-none hover:bg-[#1fbd5a] dark:hover:bg-[#1fbd5a]",
                })}
              >
                <SocialIcon platform="whatsapp" /> Message me on WhatsApp
              </a>
            ) : null}
          </div>

          <ul className="divide-y divide-border rounded-3xl border border-border bg-surface">
            {socials.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.href}
                  {...(social.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-surface-muted md:px-8"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border text-muted transition-colors group-hover:border-accent group-hover:text-accent">
                    <SocialIcon platform={social.platform} className="size-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{social.label}</span>
                    <span className="block truncate text-sm text-muted">{social.handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Frequently asked <Em>questions</Em>
            </h2>
          </Reveal>
          <Reveal>
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium">
                    {faq.question}
                    <Plus
                      aria-hidden="true"
                      className="size-5 shrink-0 text-subtle transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-3 pr-10 leading-relaxed text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
