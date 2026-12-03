import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export const Logo = () => {
  const t = useTranslations("Site");
  const tLogo = useTranslations("Logo");

  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label={tLogo("home", { name: t("name") })}>
      <span
        aria-hidden="true"
        className="grid size-7 place-items-center rounded-md border border-border-strong bg-surface font-mono text-xs font-semibold tracking-tight text-foreground transition-colors duration-150 group-hover:border-accent group-hover:text-accent"
      >
        MA
      </span>
      <span className="hidden text-sm font-medium tracking-tight sm:block">{t("name")}</span>
    </Link>
  );
};
