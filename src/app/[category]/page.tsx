import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolIcon } from "@/components/tools/tool-icon";
import { categories, getCategoryByPath } from "@/config/tools";

type Props = { params: Promise<{ category: string }> };
export function generateStaticParams() { return categories.map((category) => ({ category: category.path.slice(1) })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { category: path } = await params; const category = getCategoryByPath(path); if (!category) return {}; return { title: category.name, description: category.description, alternates: { canonical: category.path } }; }

export default async function CategoryPage({ params }: Props) {
  const { category: path } = await params; const category = getCategoryByPath(path); if (!category) notFound();
  return <>
    <section className="relative isolate border-b border-border bg-surface"><div className="aurora" aria-hidden="true" /><div className="hero-in container py-14 sm:py-16"><nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/" className="hover:text-primary">Home</Link><span className="mx-2">/</span><span>{category.name}</span></nav><div className="mt-8 flex max-w-3xl items-start gap-5"><span className={`tool-icon tool-icon-${category.accent} !size-14 shrink-0`}><ToolIcon name={category.icon} className="size-7" /></span><div><h1 className="text-4xl font-semibold sm:text-5xl">{category.name}</h1><p className="mt-3 text-lg leading-8 text-muted-foreground">{category.description} {category.tools.length} tools, all free.</p></div></div></div></section>
    <section className="container py-16"><h2 className="sr-only">All {category.shortName} tools</h2><Reveal stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">{category.tools.map((tool) => <ToolCard key={tool.slug} tool={tool} category={category} />)}</Reveal></section>
  </>;
}
