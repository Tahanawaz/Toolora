import { useTranslations } from "next-intl";
import { categories } from "@/config/tools";

type Translate = (key: string) => string;

/** The tool list with names and descriptions in the current language. */
export function buildCatalog(t: Translate) {
  const localized = categories.map((category) => ({
    ...category,
    name: t(`categories.${category.id}.name`),
    shortName: t(`categories.${category.id}.shortName`),
    description: t(`categories.${category.id}.description`),
    tools: category.tools.map((tool) => ({ ...tool, name: t(`tools.${tool.slug}.name`), description: t(`tools.${tool.slug}.description`) })),
  }));
  return { categories: localized, allTools: localized.flatMap((category) => category.tools.map((tool) => ({ ...tool, category }))) };
}

export function useCatalog() {
  const t = useTranslations();
  return buildCatalog((key) => t(key));
}

export type LocalizedCategory = ReturnType<typeof buildCatalog>["categories"][number];
export type LocalizedTool = LocalizedCategory["tools"][number];

/** Ranks tools for a search query: name prefix first, then name match, then description/category match. Every word must match. The English slug is searched too. */
export function searchTools(tools: ReturnType<typeof buildCatalog>["allTools"], query: string, limit = 8) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean); if (!words.length || query.trim().length < 2) return [];
  return tools
    .map((tool) => { const name = tool.name.toLowerCase(); const haystack = `${name} ${tool.description} ${tool.category.name} ${tool.slug}`.toLowerCase(); if (!words.every((word) => haystack.includes(word))) return null; const phrase = words.join(" "); return { tool, score: name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 : words.every((word) => name.includes(word)) ? 2 : 3 }; })
    .filter((entry): entry is { tool: (typeof tools)[number]; score: number } => entry !== null)
    .sort((a, b) => a.score - b.score).slice(0, limit).map((entry) => entry.tool);
}
