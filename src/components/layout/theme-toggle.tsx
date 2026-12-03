"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

export const ThemeToggle = () => {
  const t = useTranslations("Header");
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("toggleTheme")}
      className="relative inline-flex size-9 items-center justify-center rounded-lg text-muted transition-[background-color,color,transform] duration-150 hover:bg-surface-muted hover:text-foreground active:scale-[0.96]"
    >
      {/* Both icons render on the server; CSS picks one, so there is no hydration flash. */}
      <Sun className="size-4 scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-4 scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" />
    </button>
  );
};
