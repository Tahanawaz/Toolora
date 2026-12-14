import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { buildCatalog } from "@/i18n/catalog";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/i18n/seo";
import { Reveal } from "@/components/reveal";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolIcon } from "@/components/tools/tool-icon";
import { categories, getCategoryByPath } from "@/config/tools";

type Props = { params: Promise<{ category: string }> };
export function generateStaticParams() { return categories.map((category) => ({ category: category.path.slice(1) })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { category: path } = await params; const found = getCategoryByPath(path); if (!found) return {}; const t = await getTranslations(); return pageMetadata({ locale: await getLocale() as Locale, path: found.path, title: t(`categories.${found.id}.name`), description: t(`categories.${found.id}.description`) }); }

export default async function CategoryPage({ params }: Props) {
  const { category: path } = await params; const found = getCategoryByPath(path); if (!found) notFound();
  const t = await getTranslations(); const category = buildCatalog((key) => t(key)).categories.find((entry) => entry.id === found.id)!;
  return <>
    <section className="relative isolate border-b border-border bg-surface"><div className="aurora" aria-hidden="true" /><div className="hero-in container py-14 sm:py-16"><nav aria-label={t("category.breadcrumb")} className="text-sm font-semibold text-muted-foreground"><Link href="/" className="hover:text-primary">{t("category.home")}</Link><span className="mx-2">/</span><span>{category.name}</span></nav><div className="mt-8 flex max-w-3xl items-start gap-5"><span className={`tool-icon tool-icon-${category.accent} !size-14 shrink-0`}><ToolIcon name={category.icon} className="size-7" /></span><div><h1 className="text-4xl font-semibold sm:text-5xl">{category.name}</h1><p className="mt-3 text-lg leading-8 text-muted-foreground">{t("category.intro", { description: category.description, count: category.tools.length })}</p></div></div></div></section>
    <section className="container py-16"><h2 className="sr-only">{t("category.allHeading", { name: category.shortName })}</h2><Reveal stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">{category.tools.map((tool) => <ToolCard key={tool.slug} tool={tool} category={category} />)}</Reveal></section>
  </>;
}
