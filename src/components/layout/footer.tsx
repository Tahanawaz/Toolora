import Link from "next/link";
import { ArrowRight, BadgeCheck, ShieldCheck, Zap } from "lucide-react";
import { allTools, categories } from "@/config/tools";
import { ToolIcon } from "@/components/tools/tool-icon";
import { BackToTop, OpenSearchButton } from "./footer-actions";
import { Logo } from "./logo";

const popularTools = allTools.filter((tool) => tool.popular).slice(0, 6);
const companyLinks = [["About", "/about"], ["Contact", "/contact"], ["FAQ", "/faq"]];
const legalLinks = [["Privacy Policy", "/privacy"], ["Terms", "/terms"], ["Disclaimer", "/disclaimer"]];
const trust = [{ icon: ShieldCheck, label: "Files stay on your device" }, { icon: Zap, label: "No sign-up" }, { icon: BadgeCheck, label: "Free to use" }];

export function Footer() {
  return <footer className="relative mt-24 overflow-hidden bg-[#080c18] text-white">
    {/* Atmosphere */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-400/50 to-transparent" />
      <div className="absolute -top-32 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="absolute -right-24 bottom-24 size-80 rounded-full bg-pink-600/10 blur-3xl" />
      <div className="absolute -left-24 top-1/3 size-72 rounded-full bg-indigo-600/10 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
    </div>

    <div className="container relative">
      {/* Call to action */}
      <div className="relative -mb-px pt-14">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-linear-to-br from-white/[.07] to-white/[.02] p-7 shadow-[0_30px_80px_-40px_rgba(124,58,237,.6)] sm:p-9">
          <div aria-hidden="true" className="absolute -right-16 -top-20 size-64 rounded-full bg-linear-to-br from-indigo-500/30 via-violet-500/25 to-pink-500/25 blur-3xl" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-violet-300">{allTools.length} tools · zero sign-ups</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-.03em] sm:text-3xl">Find the right tool in seconds.</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-400">PDF, image, text, and developer utilities that run in your browser—fast, private, and ready when you are.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <OpenSearchButton />
              <Link href="/#all-tools" className="btn-shine group inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-slate-900 shadow-[0_10px_30px_-10px_rgba(255,255,255,.35)] transition-transform duration-300 hover:-translate-y-0.5">Browse all tools<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" /></Link>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="grid gap-12 py-16 lg:grid-cols-[1.15fr_2fr]">
        <div>
          <Logo id="logo-footer" />
          <p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">A calm, dependable set of tools for everyday digital work. No accounts, no clutter—just results.</p>
          <ul className="mt-6 flex flex-wrap gap-2">{trust.map(({ icon: Icon, label }) => <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-xs font-semibold text-slate-300"><Icon className="size-3.5 text-violet-300" aria-hidden="true" />{label}</li>)}</ul>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          <FooterGroup title="Categories">{categories.map((category) => <li key={category.id}><Link href={category.path} className="group flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"><span className={`tool-icon tool-icon-${category.accent} tile-soft !size-6 !rounded-md opacity-80 transition-opacity group-hover:opacity-100`}><ToolIcon name={category.icon} className="size-3" /></span>{category.shortName}<span className="text-[11px] text-slate-600 transition-colors group-hover:text-slate-400">{category.tools.length}</span></Link></li>)}</FooterGroup>
          <FooterGroup title="Popular">{popularTools.map((tool) => <li key={`${tool.category.id}-${tool.slug}`}><FooterLink href={`${tool.category.path}/${tool.slug}`}>{tool.name}</FooterLink></li>)}</FooterGroup>
          <FooterGroup title="Company">{companyLinks.map(([label, href]) => <li key={href}><FooterLink href={href}>{label}</FooterLink></li>)}</FooterGroup>
          <FooterGroup title="Legal">{legalLinks.map(([label, href]) => <li key={href}><FooterLink href={href}>{label}</FooterLink></li>)}</FooterGroup>
        </div>
      </div>
    </div>

    {/* Wordmark */}
    <div aria-hidden="true" className="pointer-events-none relative -mb-[3vw] select-none overflow-hidden text-center">
      <span className="block bg-linear-to-b from-white/[.07] to-transparent bg-clip-text text-[clamp(4.5rem,17vw,15rem)] font-black leading-none tracking-[-.07em] text-transparent">ToolAura</span>
    </div>

    {/* Bottom bar */}
    <div className="relative border-t border-white/10 bg-[#070a14]/80 backdrop-blur">
      <div className="container flex flex-col items-start gap-3 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 ToolAura. All rights reserved.</p>
        <div className="flex items-center gap-4"><p className="hidden sm:block">Smart tools. Simple solutions.</p><BackToTop /></div>
      </div>
    </div>
  </footer>;
}

function FooterGroup({ title, children }: { title: string; children: React.ReactNode }) { return <div><h2 className="text-xs font-extrabold uppercase tracking-[.16em] text-slate-300">{title}</h2><ul className="mt-5 space-y-3">{children}</ul></div>; }
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) { return <Link href={href} className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-white"><span className="relative">{children}<span className="absolute -bottom-0.5 left-0 h-px w-0 bg-linear-to-r from-violet-400 to-pink-400 transition-all duration-300 group-hover:w-full" /></span></Link>; }
