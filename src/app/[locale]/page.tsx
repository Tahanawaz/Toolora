import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { useCatalog } from "@/i18n/catalog";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/i18n/seo";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolIcon } from "@/components/tools/tool-icon";
import { ToolSearch } from "@/components/tools/tool-search";

export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return pageMetadata({ locale: await getLocale() as Locale, path: "/", title: t("meta.siteTitle"), description: t("meta.siteDescription"), absoluteTitle: true }); }

const jobs = [
  { key: "photo20", path: "/image-tools/compress-image-to-20kb" },
  { key: "merge", path: "/pdf-tools/merge-pdf" },
  { key: "passport", path: "/image-tools/passport-photo" },
  { key: "signature", path: "/image-tools/signature-resizer" },
  { key: "word", path: "/pdf-tools/word-to-pdf" },
  { key: "ocr", path: "/image-tools/image-to-text" },
];

const faqs = [1, 2, 3, 4];

export default function Home() {
  const t = useTranslations(); const { categories, allTools } = useCatalog();
  const popular = allTools.filter((tool) => tool.popular).slice(0, 8);
  const toolFor = (path: string) => allTools.find((tool) => `${tool.category.path}/${tool.slug}` === path);
  return <>
    <section className="relative isolate z-10 -mt-22 border-b border-border bg-surface pt-22">
      <div className="aurora" aria-hidden="true" />
      <div className="container relative grid items-center gap-12 pb-16 pt-16 sm:pb-20 sm:pt-24 lg:grid-cols-[1fr_auto]">
        <div className="hero-in max-w-3xl">
          <p><span className="pill"><span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,.18)]" />{t("home.kicker", { count: allTools.length })}</span></p>
          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.16] sm:text-6xl sm:leading-[1.08] lg:text-[4.2rem]">{t("home.heroFirst")}<br /><span className="scribble"><span className="text-gradient">{t("home.heroMarked")}</span><svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M2 8.5C40 3.5 92 2.8 132 5.2c22 1.3 44 3.4 66 1.6" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" /></svg></span>{t("home.heroComma")}<br />{t("home.heroLast")}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">{t("home.subtitle")}</p>
          <div className="relative z-50 mt-9 max-w-2xl panel rounded-[1.4rem] p-1.5 shadow-(--shadow-lift)! transition-colors focus-within:border-primary/40"><ToolSearch /></div>
          <p className="mt-4 text-sm text-muted-foreground">{t("home.trySearch")}</p>
        </div>
        <ExampleCard />
      </div>
    </section>

    <ToolMarquee />

    <section className="container py-20" aria-labelledby="popular-title">
      <SectionHeading id="popular-title" title={t("home.mostUsed")} link={{ href: "#all-tools", label: t("home.browseEverything") }} />
      <Reveal stagger className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{popular.map((tool) => <ToolCard key={`${tool.category.id}-${tool.slug}`} tool={tool} category={tool.category} />)}</Reveal>
    </section>

    <section className="border-y border-border bg-surface py-24">
      <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 id="jobs-title" className="text-3xl font-semibold sm:text-4xl">{t("home.jobsTitle")}</h2>
          <p className="mt-4 max-w-sm leading-7 text-muted-foreground">{t("home.jobsText")}</p>
        </div>
        <ul aria-labelledby="jobs-title" className="panel divide-y divide-border overflow-hidden rounded-3xl">
          {jobs.map((job) => { const tool = toolFor(job.path); return <li key={job.path}><Link href={job.path} className="group flex items-center gap-4 px-5 py-4.5 transition-colors hover:bg-muted/60 hover:text-primary sm:px-6">
            <span className="flex-1 font-medium">{t(`home.jobs.${job.key}`)}</span>
            {tool && <span className="hidden shrink-0 text-sm text-muted-foreground transition-colors group-hover:text-primary sm:block">{tool.name}</span>}
            <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </Link></li>; })}
        </ul>
      </div>
    </section>

    <section id="all-tools" className="container scroll-mt-24 py-20">
      <SectionHeading id="categories-title" title={t("home.byType")} />
      <Reveal stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => <Link href={category.path} key={category.id} className="card group flex h-full flex-col rounded-3xl p-6">
          <span className={`tool-icon tool-icon-${category.accent}`}><ToolIcon name={category.icon} /></span>
          <h3 className="mt-6 text-lg font-bold">{category.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{category.description}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">{t("nav.toolsCount", { count: category.tools.length })} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>)}
      </Reveal>
    </section>

    <section className="container pb-4">
      <div className="panel grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:p-14">
        <div>
          <span className="mb-6 grid size-12 place-items-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"><ShieldCheck className="size-6" aria-hidden="true" /></span>
          <h2 className="text-3xl font-semibold sm:text-4xl">{t("home.privacyTitle")}</h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">{t("home.privacyText")}</p>
        </div>
        <div>
          <h2 id="faq-title" className="sr-only">{t("home.questions")}</h2>
          <div className="divide-y divide-border border-y border-border">{faqs.map((n) => <details key={n} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">{t(`home.faq.q${n}`)}<span className="text-xl font-light text-muted-foreground transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{t(`home.faq.a${n}`)}</p></details>)}</div>
        </div>
      </div>
    </section>
  </>;
}

/** A worked example of the most common job, so the page shows what a tool does instead of describing it. */
function ExampleCard() {
  const t = useTranslations();
  return <Link href="/image-tools/compress-image-to-20kb" className="hero-in panel group hidden w-[21rem] rotate-[1.5deg] rounded-3xl p-6 shadow-(--shadow-lift)! transition-transform duration-300 hover:rotate-0 lg:block">
    <p className="text-xs font-medium text-muted-foreground">{t("home.example.label")}</p>
    <div className="mt-3 flex items-center gap-3"><span className="tool-icon tool-icon-violet !size-10"><ToolIcon name="ImageIcon" className="size-5" /></span><span><span className="block font-semibold">{t("home.example.file")}</span><span className="block text-xs text-muted-foreground">{t("home.example.pixels")}</span></span></div>
    <div className="mt-6 flex items-end justify-between border-t border-dashed border-border pt-4"><span><span className="block text-xs text-muted-foreground">{t("home.example.before")}</span><span className="text-lg text-muted-foreground line-through decoration-1">{t("home.example.beforeSize")}</span></span><ArrowRight className="mb-1.5 size-4 text-muted-foreground" /><span className="text-right"><span className="block text-xs text-muted-foreground">{t("home.example.after")}</span><span className="font-display text-3xl font-semibold text-emerald-600 dark:text-emerald-400">{t("home.example.afterSize")}</span></span></div>
    <p className="mt-5 flex items-center justify-between rounded-xl bg-muted/70 px-3 py-2.5 text-sm font-semibold transition-colors group-hover:bg-muted">{t("tools.compress-image-to-20kb.name")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></p>
  </Link>;
}

function ToolMarquee() {
  const t = useTranslations(); const { allTools } = useCatalog();
  return <div className="marquee overflow-hidden border-b border-border bg-background py-3.5" aria-label={t("home.marquee")}><div className="marquee-track flex w-max">{[0, 1].map((copy) => <div key={copy} className="flex gap-2.5 pr-2.5" aria-hidden={copy === 1 || undefined}>{allTools.map((tool) => <Link key={`${tool.category.id}-${tool.slug}`} href={`${tool.category.path}/${tool.slug}`} tabIndex={copy === 1 ? -1 : undefined} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"><ToolIcon name={tool.icon} className="size-3.5" />{tool.name}</Link>)}</div>)}</div></div>;
}

function SectionHeading({ id, title, link }: { id: string; title: string; link?: { href: string; label: string } }) {
  return <div className="flex items-end justify-between gap-4"><h2 id={id} className="text-3xl font-semibold sm:text-4xl">{title}</h2>{link && <Link href={link.href} className="group hidden items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground sm:inline-flex">{link.label}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></Link>}</div>;
}
