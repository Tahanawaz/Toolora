"use client";
import { Check, Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "@/i18n/navigation";
import { localeNames, locales, localizedPath, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { LANGUAGE_KEY, savePreference } from "./language-preference";

export function LanguageSwitcher() {
  const t = useTranslations(); const locale = useLocale() as Locale; const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null); const open = openOn === pathname;
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpenOn(null); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenOn(null); };
    document.addEventListener("pointerdown", onPointer); window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); window.removeEventListener("keydown", onKey); };
  }, [open]);

  return <div ref={rootRef} className="relative">
    <button type="button" aria-label={t("nav.language")} aria-expanded={open} aria-haspopup="true" onClick={() => setOpenOn(open ? null : pathname)} className="nav-icon-btn grid size-10 place-items-center rounded-xl"><Languages size={18} aria-hidden="true" /></button>
    {/* Always in the HTML so search engines can follow the links. A full page load keeps <html lang> and fonts correct. */}
    <ul className={cn("panel dropdown-in absolute right-0 top-[calc(100%+.6rem)] z-[80] w-52 rounded-2xl p-1.5 shadow-(--shadow-lift)!", !open && "hidden")}>
      {locales.map((item) => <li key={item}><a href={localizedPath(item, pathname)} hrefLang={item} lang={item} aria-current={item === locale ? "true" : undefined} onClick={() => savePreference(LANGUAGE_KEY, item)} className={cn("flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors hover:bg-muted", item === locale && "bg-muted")}>{localeNames[item]}{item === locale && <Check className="size-4 text-primary" aria-hidden="true" />}</a></li>)}
    </ul>
  </div>;
}
