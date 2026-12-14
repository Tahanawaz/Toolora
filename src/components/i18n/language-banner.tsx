"use client";
import { X } from "lucide-react";
import { useLocale } from "next-intl";
import { useState, useSyncExternalStore } from "react";
import { usePathname } from "@/i18n/navigation";
import { locales, localizedPath, type Locale } from "@/i18n/routing";
import { LANGUAGE_KEY, readPreference, savePreference } from "./language-preference";

const DISMISSED_KEY = "toolaura:language-banner-dismissed";
// Written in the language being offered, so the person it is meant for can read it.
const offers: Record<Locale, { message: string; action: string; close: string }> = {
  en: { message: "This page is available in English — Switch?", action: "Switch", close: "Close" },
  hi: { message: "यह पेज हिन्दी में उपलब्ध है — बदलें?", action: "बदलें", close: "बंद करें" },
  id: { message: "Halaman ini tersedia dalam Bahasa Indonesia — Ganti bahasa?", action: "Ganti", close: "Tutup" },
  es: { message: "Esta página está disponible en español. ¿Cambiar de idioma?", action: "Cambiar", close: "Cerrar" },
  "pt-BR": { message: "Esta página está disponível em português. Mudar de idioma?", action: "Mudar", close: "Fechar" },
};

/** The remembered choice if there is one, otherwise the browser's first supported language. */
function preferredLocale(): Locale | null {
  if (readPreference(DISMISSED_KEY)) return null;
  const saved = readPreference(LANGUAGE_KEY);
  if (saved) return locales.find((locale) => locale === saved) ?? null;
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.toLowerCase().split("-")[0];
    const match = locales.find((locale) => locale.toLowerCase().split("-")[0] === base);
    if (match) return match;
  }
  return null;
}

export function LanguageBanner() {
  const locale = useLocale() as Locale; const pathname = usePathname();
  const target = useSyncExternalStore(() => () => {}, preferredLocale, () => null);
  const [closed, setClosed] = useState(false);
  if (closed || !target || target === locale) return null;
  const offer = offers[target];
  return <div role="region" aria-label={offer.message} lang={target} className="panel fixed inset-x-4 bottom-4 z-[90] mx-auto flex max-w-md items-center gap-3 rounded-2xl p-3 pl-4 text-sm font-semibold shadow-(--shadow-lift)!">
    <p className="min-w-0 flex-1">{offer.message}</p>
    <a href={localizedPath(target, pathname)} hrefLang={target} onClick={() => savePreference(LANGUAGE_KEY, target)} className="shrink-0 rounded-xl bg-indigo-600 px-3 py-2 text-white">{offer.action}</a>
    <button type="button" aria-label={offer.close} onClick={() => { savePreference(DISMISSED_KEY, "1"); setClosed(true); }} className="nav-icon-btn grid size-9 shrink-0 place-items-center rounded-lg"><X size={16} aria-hidden="true" /></button>
  </div>;
}
