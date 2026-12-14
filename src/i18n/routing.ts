import { defineRouting } from "next-intl/routing";

export const locales = ["en", "hi", "id", "es", "pt-BR"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeNames: Record<Locale, string> = { en: "English", hi: "हिन्दी", id: "Bahasa Indonesia", es: "Español", "pt-BR": "Português" };
/** URL folder for each language. English stays at the root. */
export const localeFolders: Record<Locale, string> = { en: "", hi: "/hi", id: "/id", es: "/es", "pt-BR": "/pt-br" };

export function localizedPath(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path;
  return `${localeFolders[locale]}${clean}` || "/";
}

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: { mode: "as-needed", prefixes: { "pt-BR": "/pt-br" } },
  // The language only ever comes from the URL: no redirects based on browser, cookie or location.
  localeDetection: false,
  localeCookie: false,
  // hreflang tags are written into the pages instead.
  alternateLinks: false,
});
