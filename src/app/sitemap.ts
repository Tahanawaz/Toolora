import type { MetadataRoute } from "next";
import { allTools, categories } from "@/config/tools";
import { siteConfig } from "@/config/site";
import { locales, localizedPath } from "@/i18n/routing";
import { languageAlternates } from "@/i18n/seo";

/** Every page in every language, each listing all its language versions. */
export default function sitemap(): MetadataRoute.Sitemap {
  const toolPages = allTools.map((tool) => `${tool.category.path}/${tool.slug}`);
  const pages = ["", "/about", "/contact", "/faq", "/privacy", "/terms", "/disclaimer", ...categories.map((c) => c.path), ...toolPages];
  const absolute = (path: string) => (path === "/" ? siteConfig.url : `${siteConfig.url}${path}`);
  return pages.flatMap((path) => locales.map((locale) => ({
    url: absolute(localizedPath(locale, path)),
    lastModified: "2026-12-14",
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : toolPages.includes(path) ? .9 : path.includes("-tools") ? .8 : .5,
    alternates: { languages: languageAlternates(path, siteConfig.url) },
  })));
}
