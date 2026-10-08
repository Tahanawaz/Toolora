import type { MetadataRoute } from "next";
import { allTools, categories } from "@/config/tools";
import { siteConfig } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap { const toolPages = allTools.map((tool) => `${tool.category.path}/${tool.slug}`); const pages = ["", "/about", "/contact", "/faq", "/privacy", "/terms", "/disclaimer", ...categories.map((c) => c.path), ...toolPages]; return pages.map((path) => ({ url: `${siteConfig.url}${path}`, lastModified: "2026-10-08", changeFrequency: path === "" ? "weekly" : "monthly", priority: path === "" ? 1 : toolPages.includes(path) ? .9 : path.includes("-tools") ? .8 : .5 })); }
