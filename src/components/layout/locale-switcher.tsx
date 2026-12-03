"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buttonStyles } from "@/components/ui/button";

/** Links to the current page in the other language. */
export const LocaleSwitcher = ({ className }: { className?: string }) => {
  const t = useTranslations("LocaleSwitcher");
  const locale = useLocale();
  const pathname = usePathname();
  const target = routing.locales.find((cur) => cur !== locale) ?? routing.defaultLocale;

  return (
    <Link
      href={pathname}
      locale={target}
      hrefLang={target}
      lang={target}
      title={t("label")}
      className={buttonStyles({ variant: "ghost", size: "sm", className })}
    >
      <Languages aria-hidden="true" />
      {t("locale", { locale: target })}
    </Link>
  );
};
