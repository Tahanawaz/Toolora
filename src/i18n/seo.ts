import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { locales, localizedPath, type Locale } from "./routing";

const openGraphLocales: Record<Locale, string> = { en: "en_US", hi: "hi_IN", id: "id_ID", es: "es_ES", "pt-BR": "pt_BR" };

export function languageAlternates(path: string, base = "") {
  const at = (locale: Locale) => { const local = localizedPath(locale, path); return base && local === "/" ? base : `${base}${local}`; };
  return Object.fromEntries([...locales.map((locale) => [locale, at(locale)]), ["x-default", at("en")]]);
}

/** Title, description, self-canonical, hreflang and social tags for one language version of a page. */
export function pageMetadata({ locale, path, title, description, absoluteTitle = false }: { locale: Locale; path: string; title: string; description: string; absoluteTitle?: boolean }): Metadata {
  const url = localizedPath(locale, path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { type: "website", siteName: siteConfig.name, title, description, url, locale: openGraphLocales[locale] },
    twitter: { card: "summary", title, description },
  };
}
