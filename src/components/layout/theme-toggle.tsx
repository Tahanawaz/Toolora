"use client";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const t = useTranslations(); const { resolvedTheme, setTheme } = useTheme();
  return <button type="button" aria-label={t("nav.toggleTheme")} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="nav-icon-btn group relative grid size-10 place-items-center overflow-hidden rounded-xl">
    <Moon size={18} className="absolute transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-12 dark:-rotate-90 dark:scale-0 dark:opacity-0" />
    <Sun size={18} className="absolute rotate-90 scale-0 opacity-0 text-amber-300 transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:rotate-45 dark:rotate-0 dark:scale-100 dark:opacity-100" />
  </button>;
}
