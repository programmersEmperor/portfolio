import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button";
import { Label } from "@/components/ui/section";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <section className="gutter relative flex min-h-[70dvh] flex-col items-center justify-center overflow-hidden py-24 text-center">
      <div aria-hidden="true" className="bg-dots mask-fade-radial absolute inset-0 -z-10" />
      <Label className="text-accent">{t("label")}</Label>
      <h1 className="text-gradient mt-5 pb-1 text-5xl font-medium tracking-tight md:text-7xl">{t("title")}</h1>
      <p className="mt-5 max-w-md text-lg text-muted">{t("description")}</p>
      <ButtonLink href="/" className="mt-10">
        <ArrowLeft className="rtl:-scale-x-100" /> {t("backHome")}
      </ButtonLink>
    </section>
  );
}
