import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolIcon } from "@/components/tools/tool-icon";
import { ToolSearch } from "@/components/tools/tool-search";
import { allTools, categories } from "@/config/tools";

const jobs = [
  { text: "Getting a photo under 20 KB for a job or admission form", path: "/image-tools/compress-image-to-20kb" },
  { text: "Joining scanned pages into one PDF", path: "/pdf-tools/merge-pdf" },
  { text: "Making passport-size photos to print at home", path: "/image-tools/passport-photo" },
  { text: "Resizing a signature for an online application", path: "/image-tools/signature-resizer" },
  { text: "Turning a Word file into a PDF before sending it", path: "/pdf-tools/word-to-pdf" },
  { text: "Copying text out of a screenshot or a photo of a page", path: "/image-tools/image-to-text" },
];

const faqs = [
  ["Is it really free?", "Yes. There's no sign-up, no trial and no daily limit."],
  ["Do you upload my files?", "No. The work happens inside your browser tab, so your files stay on your computer or phone. Image to Text and Background Remover download a helper file the first time you use them, but your image still isn't sent anywhere."],
  ["Why didn't my file get smaller?", "Some files are already about as small as they can get without looking worse. When that happens, the tool tells you instead of handing back a blurrier copy."],
  ["Does it work on a phone?", "Yes. Very large PDFs or photos can be slow on older phones, since the phone is doing the work."],
];

export default function Home() {
  const popular = allTools.filter((tool) => tool.popular).slice(0, 8);
  const toolFor = (path: string) => allTools.find((tool) => `${tool.category.path}/${tool.slug}` === path);
  return <>
    <section className="relative isolate z-10 -mt-22 border-b border-border bg-surface pt-22">
      <div className="aurora" aria-hidden="true" />
      <div className="container relative grid items-center gap-12 pb-16 pt-16 sm:pb-20 sm:pt-24 lg:grid-cols-[1fr_auto]">
        <div className="hero-in max-w-3xl">
          <p><span className="pill"><span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,.18)]" />{allTools.length} free tools. No account needed.</span></p>
          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.16] sm:text-6xl sm:leading-[1.08] lg:text-[4.2rem]">Merge a PDF,<br /><span className="scribble"><span className="text-gradient">shrink a photo</span><svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M2 8.5C40 3.5 92 2.8 132 5.2c22 1.3 44 3.4 66 1.6" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" /></svg></span>,<br />fix some text.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">Simple tools that run right in your browser. Your files stay on your device, and there&rsquo;s nothing to sign up for.</p>
          <div className="relative z-50 mt-9 max-w-2xl panel rounded-[1.4rem] p-1.5 shadow-(--shadow-lift)! transition-colors focus-within:border-primary/40"><ToolSearch /></div>
          <p className="mt-4 text-sm text-muted-foreground">Try &ldquo;20kb&rdquo;, &ldquo;merge&rdquo; or &ldquo;passport&rdquo;.</p>
        </div>
        <ExampleCard />
      </div>
    </section>

    <ToolMarquee />

    <section className="container py-20" aria-labelledby="popular-title">
      <SectionHeading id="popular-title" title="Most used" link={{ href: "#all-tools", label: "Browse everything" }} />
      <Reveal stagger className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{popular.map((tool) => <ToolCard key={`${tool.category.id}-${tool.slug}`} tool={tool} category={tool.category} />)}</Reveal>
    </section>

    <section className="border-y border-border bg-surface py-24">
      <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 id="jobs-title" className="text-3xl font-semibold sm:text-4xl">What people use it for</h2>
          <p className="mt-4 max-w-sm leading-7 text-muted-foreground">Most visits are one quick job. If yours is on this list, it&rsquo;s one click away.</p>
        </div>
        <ul aria-labelledby="jobs-title" className="panel divide-y divide-border overflow-hidden rounded-3xl">
          {jobs.map((job) => { const tool = toolFor(job.path); return <li key={job.path}><Link href={job.path} className="group flex items-center gap-4 px-5 py-4.5 transition-colors hover:bg-muted/60 hover:text-primary sm:px-6">
            <span className="flex-1 font-medium">{job.text}</span>
            {tool && <span className="hidden shrink-0 text-sm text-muted-foreground transition-colors group-hover:text-primary sm:block">{tool.name}</span>}
            <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </Link></li>; })}
        </ul>
      </div>
    </section>

    <section id="all-tools" className="container scroll-mt-24 py-20">
      <SectionHeading id="categories-title" title="Browse by type" />
      <Reveal stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => <Link href={category.path} key={category.id} className="card group flex h-full flex-col rounded-3xl p-6">
          <span className={`tool-icon tool-icon-${category.accent}`}><ToolIcon name={category.icon} /></span>
          <h3 className="mt-6 text-lg font-bold">{category.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{category.description}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">{category.tools.length} tools <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>)}
      </Reveal>
    </section>

    <section className="container pb-4">
      <div className="panel grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:p-14">
        <div>
          <span className="mb-6 grid size-12 place-items-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"><ShieldCheck className="size-6" aria-hidden="true" /></span>
          <h2 className="text-3xl font-semibold sm:text-4xl">Your files don&rsquo;t leave your computer</h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">Most sites like this upload whatever you give them to a server. ToolAura doesn&rsquo;t. The PDF, image and text work happens inside your browser tab, so there&rsquo;s nothing for us to store, share or lose.</p>
        </div>
        <div>
          <h2 id="faq-title" className="sr-only">Questions</h2>
          <div className="divide-y divide-border border-y border-border">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">{question}<span className="text-xl font-light text-muted-foreground transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{answer}</p></details>)}</div>
        </div>
      </div>
    </section>
  </>;
}

/** A worked example of the most common job, so the page shows what a tool does instead of describing it. */
function ExampleCard() {
  return <Link href="/image-tools/compress-image-to-20kb" className="hero-in panel group hidden w-[21rem] rotate-[1.5deg] rounded-3xl p-6 shadow-(--shadow-lift)! transition-transform duration-300 hover:rotate-0 lg:block">
    <p className="text-xs font-medium text-muted-foreground">For example</p>
    <div className="mt-3 flex items-center gap-3"><span className="tool-icon tool-icon-violet !size-10"><ToolIcon name="ImageIcon" className="size-5" /></span><span><span className="block font-semibold">photo_for_form.jpg</span><span className="block text-xs text-muted-foreground">4032 × 3024 pixels</span></span></div>
    <div className="mt-6 flex items-end justify-between border-t border-dashed border-border pt-4"><span><span className="block text-xs text-muted-foreground">Before</span><span className="text-lg text-muted-foreground line-through decoration-1">3.8 MB</span></span><ArrowRight className="mb-1.5 size-4 text-muted-foreground" /><span className="text-right"><span className="block text-xs text-muted-foreground">After</span><span className="font-display text-3xl font-semibold text-emerald-600 dark:text-emerald-400">19 KB</span></span></div>
    <p className="mt-5 flex items-center justify-between rounded-xl bg-muted/70 px-3 py-2.5 text-sm font-semibold transition-colors group-hover:bg-muted">Compress Image to 20KB<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></p>
  </Link>;
}

function ToolMarquee() {
  return <div className="marquee overflow-hidden border-b border-border bg-background py-3.5" aria-label="Browse all tools"><div className="marquee-track flex w-max">{[0, 1].map((copy) => <div key={copy} className="flex gap-2.5 pr-2.5" aria-hidden={copy === 1 || undefined}>{allTools.map((tool) => <Link key={`${tool.category.id}-${tool.slug}`} href={`${tool.category.path}/${tool.slug}`} tabIndex={copy === 1 ? -1 : undefined} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"><ToolIcon name={tool.icon} className="size-3.5" />{tool.name}</Link>)}</div>)}</div></div>;
}

function SectionHeading({ id, title, link }: { id: string; title: string; link?: { href: string; label: string } }) {
  return <div className="flex items-end justify-between gap-4"><h2 id={id} className="text-3xl font-semibold sm:text-4xl">{title}</h2>{link && <Link href={link.href} className="group hidden items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground sm:inline-flex">{link.label}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></Link>}</div>;
}
