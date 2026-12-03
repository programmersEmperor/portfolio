import { useTranslations } from "next-intl";
import { navigation, site, socials } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { SocialIcon } from "@/components/icons";
import { Label, StatusDot } from "@/components/ui/section";
import { Logo } from "./logo";

export const SiteFooter = () => {
  const t = useTranslations("Footer");
  const tSite = useTranslations("Site");
  const tNav = useTranslations("Navigation");
  const tSocials = useTranslations("Socials");

  return (
    <footer className="border-t border-border">
      <div className="gutter grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-[2fr_1fr_1fr] md:py-16">
        <div className="col-span-2 space-y-4 md:col-span-1">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {tSite("role")}. {tSite("credential")}.
          </p>
        </div>

        <nav aria-label={t("nav")}>
          <Label>{t("pages")}</Label>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-foreground">
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <Label>{t("elsewhere")}</Label>
          <ul className="mt-4 space-y-2.5 text-sm">
            {socials
              .filter((social) => social.platform !== "phone")
              .map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    {...(social.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
                  >
                    <SocialIcon platform={social.platform} className="size-3.5" />
                    {tSocials(social.platform)}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>

      <div className="gutter flex flex-col gap-3 border-t border-border py-5 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>{t("copyright", { year: new Date().getFullYear(), name: tSite("name") })}</p>
        {site.openToWork ? (
          <p className="inline-flex items-center gap-2">
            <StatusDot />
            {tSite("availability")}
          </p>
        ) : null}
      </div>
    </footer>
  );
};
