import type { Metadata } from "next";
import { MapPin, Plus } from "lucide-react";
import type { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { getContent } from "@/content";
import { contactPhone, site, socials } from "@/content/site";
import { buttonStyles } from "@/components/ui/button";
import { SocialIcon } from "@/components/icons";
import { PageHeader } from "@/components/ui/page-header";
import { Label, Section, StatusDot } from "@/components/ui/section";

type Props = { params: Promise<{ locale: Locale }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ContactPage" });
  return pageMetadata({ locale, title: t("metaTitle"), description: t("metaDescription"), path: "/contact" });
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ContactPage");
  const tSite = await getTranslations("Site");
  const tSocials = await getTranslations("Socials");
  const { faqs } = getContent(locale);

  return (
    <>
      <PageHeader path="/contact" title={t("title")} description={t("description")} />

      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-b border-border lg:border-e lg:border-b-0">
          <div className="gutter py-8 md:py-10 lg:py-14">
            {site.openToWork ? (
              <>
                <p className="inline-flex items-center gap-2.5 text-sm font-medium">
                  <StatusDot />
                  {tSite("availability")}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {t("openToWorkDetail")}
                </p>
              </>
            ) : (
              <>
                <p className="inline-flex items-center gap-2.5 text-sm font-medium">
                  <span className="size-2 rounded-full bg-subtle" />
                  {t("notLooking")}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {t("notLookingDetail")}
                </p>
              </>
            )}
            <p className="mt-5 flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4 text-subtle" aria-hidden="true" />
              {t("basedIn", { location: tSite("location") })}
            </p>
            {contactPhone ? (
              <a
                href={contactPhone.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: "secondary", className: "mt-6 w-full" })}
              >
                <SocialIcon platform="whatsapp" /> {t("whatsapp")}
              </a>
            ) : null}
          </div>
        </div>

        <ul className="divide-y divide-border">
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
                    <span className="block text-sm font-medium">{tSocials(social.platform)}</span>
                    <span dir="ltr" className="block truncate font-mono text-xs text-subtle">
                      {social.handle}
                    </span>
                  </span>
                </a>
              </li>
            ))}
        </ul>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr]">
          <div className="gutter pt-16 pb-6 lg:py-24 lg:border-e lg:border-border">
            <Label className="text-accent">{t("faqLabel")}</Label>
            <h2 className="mt-5 text-3xl leading-[1.12] font-medium tracking-tight md:text-4xl">
              {t("faqTitle")}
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
                <p className="mt-3 pe-10 leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
