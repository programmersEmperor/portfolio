"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { navigation, site } from "@/content/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { LocaleSwitcher } from "./locale-switcher";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

/** Contact is the header's call to action, so it isn't repeated as a plain link. */
const links = navigation.filter((item) => item.href !== "/contact");

export const SiteHeader = () => {
  const t = useTranslations("Header");
  const tNav = useTranslations("Navigation");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl backdrop-saturate-150">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-3 focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        {t("skipToContent")}
      </a>

      <div className="frame gutter flex h-14 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo />

          <nav aria-label={t("mainNav")} className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-md px-3 py-1.5 text-sm transition-colors duration-150",
                        active ? "bg-surface-muted text-foreground" : "text-muted hover:text-foreground",
                      )}
                    >
                      {tNav(item.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <LocaleSwitcher />
          <ThemeToggle />
          {site.resume ? (
            <ButtonLink href={site.resume} variant="ghost" size="sm" className="hidden sm:inline-flex">
              {t("resume")}
            </ButtonLink>
          ) : null}
          <ButtonLink href="/contact" size="sm" className="hidden sm:inline-flex">
            {t("getInTouch")}
          </ButtonLink>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface-muted md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="h-[calc(100dvh-3.5rem)] border-t border-border bg-background md:hidden"
      >
        <nav aria-label={t("mobileNav")} className="gutter flex h-full flex-col justify-between py-6">
          <ul className="flex flex-col">
            {navigation.map((item, index) => (
              <li key={item.href} className="stagger" style={{ "--i": index } as CSSProperties}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="flex items-baseline justify-between border-b border-border py-4 text-2xl font-medium tracking-tight aria-[current=page]:text-accent"
                >
                  {tNav(item.key)}
                  <span className="font-mono text-xs text-subtle">0{index + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          {site.resume ? (
            <ButtonLink href={site.resume} variant="secondary" className="w-full">
              {t("viewResume")}
            </ButtonLink>
          ) : null}
        </nav>
      </div>
    </header>
  );
};
