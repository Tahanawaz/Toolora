import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { allTools, categories } from "@/config/tools";
import { ToolIcon } from "@/components/tools/tool-icon";
import { BackToTop, OpenSearchButton } from "./footer-actions";
import { Logo } from "./logo";

const popularTools = allTools.filter((tool) => tool.popular).slice(0, 6);
const companyLinks = [["About", "/about"], ["Contact", "/contact"], ["FAQ", "/faq"]];
const legalLinks = [["Privacy Policy", "/privacy"], ["Terms", "/terms"], ["Disclaimer", "/disclaimer"]];

export function Footer() {
  return <footer className="mt-24 border-t border-white/10 bg-[#0a0914] bg-[radial-gradient(60rem_24rem_at_15%_0%,rgba(99,102,241,.2),transparent_70%),radial-gradient(40rem_20rem_at_90%_10%,rgba(192,38,211,.12),transparent_70%)] text-white">
    <div className="container">
      {/* Ask */}
      <div className="flex flex-col gap-6 border-b border-white/10 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">Missing a tool you need?</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">Tell us what you were trying to do, and we&rsquo;ll look at adding it.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <OpenSearchButton />
          <Link href="/contact" className="group inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-200">Suggest a tool<ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" /></Link>
        </div>
      </div>

      {/* Links */}
      <div className="grid gap-12 py-14 lg:grid-cols-[1.15fr_2fr]">
        <div>
          <Logo id="logo-footer" onDark />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">Free browser tools for the small file jobs that come up every day. No accounts, no uploads.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          <FooterGroup title="Categories">{categories.map((category) => <li key={category.id}><Link href={category.path} className="group flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"><ToolIcon name={category.icon} className="size-4 text-slate-500 transition-colors group-hover:text-white" />{category.shortName}<span className="text-xs text-slate-600">{category.tools.length}</span></Link></li>)}</FooterGroup>
          <FooterGroup title="Popular">{popularTools.map((tool) => <li key={`${tool.category.id}-${tool.slug}`}><FooterLink href={`${tool.category.path}/${tool.slug}`}>{tool.name}</FooterLink></li>)}</FooterGroup>
          <FooterGroup title="Company">{companyLinks.map(([label, href]) => <li key={href}><FooterLink href={href}>{label}</FooterLink></li>)}</FooterGroup>
          <FooterGroup title="Legal">{legalLinks.map(([label, href]) => <li key={href}><FooterLink href={href}>{label}</FooterLink></li>)}</FooterGroup>
        </div>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container flex flex-col items-start gap-3 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 ToolAura</p>
        <BackToTop />
      </div>
    </div>
  </footer>;
}

function FooterGroup({ title, children }: { title: string; children: React.ReactNode }) { return <div><h3 className="text-sm font-semibold text-slate-200">{title}</h3><ul className="mt-4 space-y-3">{children}</ul></div>; }
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) { return <Link href={href} className="text-sm text-slate-400 underline-offset-4 transition-colors hover:text-white hover:underline">{children}</Link>; }
