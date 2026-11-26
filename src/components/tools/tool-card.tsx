import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Tool, ToolCategory } from "@/config/tools";
import { ToolIcon } from "./tool-icon";

export function ToolCard({ tool, category }: { tool: Tool; category: ToolCategory }) {
  return <Link id={tool.slug} href={`${category.path}/${tool.slug}`} className="premium-card group flex h-full flex-col rounded-2xl border border-border bg-surface p-4 sm:p-5 transition-[border-color,box-shadow] duration-200 hover:border-foreground/20 hover:shadow-[0_8px_24px_-14px_rgba(15,23,42,.25)]">
    <div className="flex items-start justify-between"><span className={`tool-icon tool-icon-${category.accent}`}><ToolIcon name={tool.icon} /></span><ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" /></div>
    <h3 className="mt-4 text-[.95rem] font-bold leading-snug sm:mt-5 sm:text-base">{tool.name}</h3>
    <p className="mt-1.5 hidden text-sm leading-6 text-muted-foreground sm:block">{tool.description}</p>
  </Link>;
}
