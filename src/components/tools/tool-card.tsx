import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import type { LocalizedCategory, LocalizedTool } from "@/i18n/catalog";
import { ToolIcon } from "./tool-icon";

export function ToolCard({ tool, category }: { tool: LocalizedTool; category: LocalizedCategory }) {
  return <Link id={tool.slug} href={`${category.path}/${tool.slug}`} className="card group flex h-full flex-col rounded-2xl p-4 sm:p-5">
    <div className="flex items-start justify-between"><span className={`tool-icon tool-icon-${category.accent}`}><ToolIcon name={tool.icon} /></span><ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" /></div>
    <h3 className="mt-4 text-[.95rem] font-bold leading-snug sm:mt-5 sm:text-base">{tool.name}</h3>
    <p className="mt-1.5 hidden text-sm leading-6 text-muted-foreground sm:block">{tool.description}</p>
  </Link>;
}
