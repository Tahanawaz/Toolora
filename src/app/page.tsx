import Link from "next/link";
import { ArrowUpRight, Check, CloudOff, Gauge, Layers3, MousePointerClick, SearchCheck, ShieldCheck, Sparkles, WandSparkles, Zap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolIcon } from "@/components/tools/tool-icon";
import { ToolSearch } from "@/components/tools/tool-search";
import { allTools, categories } from "@/config/tools";

export default function Home() {
  const popular = allTools.filter((tool) => tool.popular).slice(0, 8);
  return <>
    <section className="relative -mt-22 overflow-hidden border-b border-border bg-surface pt-22">
      <div className="hero-grid absolute inset-0" />
      <div className="hero-orb absolute left-1/2 top-16 size-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-400/20 to-violet-500/20 blur-3xl" />
      <div className="absolute -left-40 top-44 size-80 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="container relative py-20 text-center sm:py-28 lg:py-32">
        <Reveal>
          <span className="eyebrow"><Sparkles className="size-3.5" /> 41 free tools &middot; No sign-up</span>
          <h1 className="mx-auto mt-7 max-w-5xl text-4xl font-extrabold leading-[1.02] tracking-[-.055em] sm:text-6xl lg:text-[5.2rem]">One beautiful workspace for <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">everyday files.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">PDFs, images, text, and developer utilities—carefully organized, private by design, and ready in a few clicks.</p>
          <div className="premium-panel relative z-50 mx-auto mt-9 max-w-3xl rounded-[1.6rem] p-2 sm:p-3"><ToolSearch /></div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Check className="size-4 text-emerald-500" /> Free to use</span><span className="inline-flex items-center gap-1.5"><Check className="size-4 text-emerald-500" /> No registration</span><span className="inline-flex items-center gap-1.5"><Check className="size-4 text-emerald-500" /> Browser-first privacy</span></div>
          <div className="relative z-0 mx-auto mt-12 grid max-w-3xl grid-cols-3 divide-x divide-border rounded-2xl border border-border/80 bg-surface/90 py-5 shadow-lg shadow-indigo-950/5"><Metric value="41" label="Focused tools" /><Metric value="4" label="Clear categories" /><Metric value="0" label="Accounts needed" /></div>
        </Reveal>
      </div>
    </section>

    <section className="container py-24" aria-labelledby="popular-title">
      <SectionHeading eyebrow="Curated essentials" title="Popular tools, ready when you are" description="The fastest route to the tasks people handle every day." id="popular-title" />
      <Reveal className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><>{popular.map((tool) => <ToolCard key={`${tool.category.id}-${tool.slug}`} tool={tool} category={tool.category} />)}</></Reveal>
    </section>

    <section id="all-tools" className="scroll-mt-24 border-y border-border bg-surface/75 py-24">
      <div className="container">
        <SectionHeading eyebrow="Four clear collections" title="Everything has its place" description="Start with the kind of content you have. We will guide you from there." id="categories-title" />
        <Reveal className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <>{categories.map((category, index) => <Link href={category.path} key={category.id} className="premium-card group relative rounded-[1.5rem] border border-border/80 bg-background p-6 shadow-[0_12px_35px_rgba(31,38,91,.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[0_24px_60px_rgba(79,70,229,.12)]"><div className="flex items-start justify-between"><span className={`tool-icon tool-icon-${category.accent} transition-transform group-hover:scale-110`}><ToolIcon name={category.icon} /></span><span className="text-4xl font-black tracking-[-.08em] text-foreground/[.06]">0{index + 1}</span></div><h3 className="mt-8 text-xl font-extrabold tracking-[-.03em]">{category.name}</h3><p className="mt-2 min-h-18 text-sm leading-6 text-muted-foreground">{category.description}</p><span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-primary">Explore {category.tools.length} tools <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span></Link>)}</>
        </Reveal>
      </div>
    </section>

    <section className="container py-24">
      <div className="premium-panel overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-14">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div><span className="eyebrow"><ShieldCheck className="size-3.5" /> Privacy, made practical</span><h2 className="mt-6 text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">Powerful tools without giving up your files.</h2><p className="mt-5 text-base leading-7 text-muted-foreground">Toolora keeps compatible processing in your browser, loads heavy engines only when needed, and explains limitations before you start.</p></div>
          <div className="grid gap-4 sm:grid-cols-2"><Benefit icon={<CloudOff />} title="Local-first" text="Compatible files stay on your device instead of being uploaded." /><Benefit icon={<Gauge />} title="Fast by design" text="Heavy libraries load only on the pages that need them." /><Benefit icon={<Layers3 />} title="One familiar flow" text="Consistent controls and feedback across every category." /><Benefit icon={<Zap />} title="Instant access" text="No account, dashboard, or unnecessary setup." /></div>
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden border-y border-white/10 bg-[#090e1c] py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,.3),transparent_42%)]" />
      <div className="container relative"><SectionHeading eyebrow="A calm, simple workflow" title="Done in three thoughtful steps" description="No learning curve. Just choose, process, and use your result." id="how-title" light /><Reveal className="mt-12 grid gap-5 md:grid-cols-3"><><Step number="01" icon={<SearchCheck />} title="Choose a tool" text="Search by task or open one of the four focused collections." /><Step number="02" icon={<MousePointerClick />} title="Add your content" text="Upload a file or paste text, then adjust clear settings." /><Step number="03" icon={<WandSparkles />} title="Download the result" text="Preview your output, then copy it or save it to your device." /></></Reveal></div>
    </section>

    <section className="container py-24"><SectionHeading eyebrow="Good to know" title="Answers without the fine print" description="Straightforward details about access, files, and privacy." id="faq-title" /><div className="premium-panel mx-auto mt-10 max-w-3xl divide-y divide-border rounded-[1.5rem] px-6 sm:px-8">{[["Is Toolora free to use?", "Yes. Toolora tools work without registration or payment."], ["Are my files uploaded?", "PDF, image, text, and developer tools process content locally in your browser."], ["Can I download the results?", "Yes. File tools provide downloads, while text and developer tools provide copy and text-download actions."], ["Does Toolora keep my documents?", "No. The current tools use local browser processing and no permanent document storage."]].map(([question, answer]) => <details key={question} className="group py-6"><summary className="cursor-pointer list-none font-extrabold marker:hidden">{question}<span className="float-right grid size-7 place-items-center rounded-full bg-muted text-primary transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 pr-10 text-sm leading-6 text-muted-foreground">{answer}</p></details>)}</div></section>
  </>;
}

function Metric({ value, label }: { value: string; label: string }) { return <div className="px-2"><strong className="block text-2xl font-extrabold tracking-tight sm:text-3xl">{value}</strong><span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground sm:text-xs">{label}</span></div>; }
function SectionHeading({ eyebrow, title, description, id, light = false }: { eyebrow: string; title: string; description: string; id: string; light?: boolean }) { return <div className="mx-auto max-w-2xl text-center"><span className="text-xs font-extrabold uppercase tracking-[.18em] text-primary">{eyebrow}</span><h2 id={id} className="mt-4 text-3xl font-extrabold tracking-[-.045em] sm:text-5xl">{title}</h2><p className={`mt-4 leading-7 ${light ? "text-slate-300" : "text-muted-foreground"}`}>{description}</p></div>; }
function Benefit({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) { return <div className="rounded-2xl border border-border/80 bg-surface/70 p-5 transition-transform hover:-translate-y-1"><span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary [&>svg]:size-4">{icon}</span><h3 className="mt-4 font-extrabold">{title}</h3><p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p></div>; }
function Step({ number, icon, title, text }: { number: string; icon: React.ReactNode; title: string; text: string }) { return <div className="rounded-[1.4rem] border border-white/10 bg-white/[.055] p-7 shadow-2xl shadow-black/10 backdrop-blur-sm transition-transform hover:-translate-y-1"><div className="flex items-center justify-between"><span className="grid size-10 place-items-center rounded-xl bg-indigo-500/15 text-indigo-300 [&>svg]:size-5">{icon}</span><span className="text-xs font-black tracking-[.18em] text-indigo-300">{number}</span></div><h3 className="mt-8 text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{text}</p></div>; }
