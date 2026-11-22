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
    <section className="relative overflow-hidden border-b border-border bg-surface/80"><div className="hero-grid absolute inset-0 opacity-60" /><div className="hero-in container relative py-16 sm:py-20"><nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground"><Link href="/" className="hover:text-primary">Home</Link><span className="mx-2">/</span><span>{category.name}</span></nav><div className="mt-9 flex max-w-3xl items-start gap-5"><span className="relative shrink-0"><span className="glow-pulse absolute -inset-3 rounded-[1.6rem] bg-primary/25 blur-xl" /><span className={`tool-icon tool-icon-${category.accent} !size-16 !rounded-[1.25rem]`}><ToolIcon name={category.icon} className="size-8" /></span></span><div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-primary">{category.tools.length} focused utilities</p><h1 className="mt-2 text-4xl font-extrabold tracking-[-.05em] sm:text-6xl">{category.name}</h1><p className="mt-4 text-lg leading-8 text-muted-foreground">{category.description} Every tool is designed to be clear, fast, and honest about how it handles your content.</p></div></div></div></section>
    <section className="container py-16"><div className="mb-9 flex items-end justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-primary">Browse the collection</p><h2 className="mt-2 text-3xl font-extrabold tracking-[-.04em]">Choose a tool</h2></div><p className="hidden rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-bold text-muted-foreground sm:block">No account required</p></div><Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{category.tools.map((tool) => <ToolCard key={tool.slug} tool={tool} category={category} />)}</Reveal></section>
  </>;
}
