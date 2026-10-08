import Link from "next/link";
import { categories } from "@/config/tools";
import { Logo } from "./logo";

const companyLinks = [["About", "/about"], ["Contact", "/contact"], ["FAQ", "/faq"]];
const legalLinks = [["Privacy", "/privacy"], ["Terms", "/terms"], ["Disclaimer", "/disclaimer"]];

export function Footer() { return <footer className="relative mt-24 overflow-hidden border-t border-white/10 bg-[#0a0f1d] text-white"><div className="absolute -right-24 -top-24 size-72 rounded-full bg-indigo-600/15 blur-3xl" /><div className="container relative grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]"><div><Logo /><p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">A polished set of private, dependable tools for everyday digital work. No account required.</p><span className="mt-5 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-indigo-300">41 tools · Browser first</span></div><FooterGroup title="Tools" links={categories.map((category) => [category.shortName, category.path])} /><FooterGroup title="Company" links={companyLinks} /><FooterGroup title="Legal" links={legalLinks} /></div><div className="border-t border-white/10"><div className="container flex flex-col gap-2 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>&copy; 2026 Toolora.</p><p>Smart tools. Simple solutions.</p></div></div></footer>; }

function FooterGroup({ title, links }: { title: string; links: string[][] }) { return <div><h2 className="text-sm font-extrabold text-white">{title}</h2><ul className="mt-4 space-y-3">{links.map(([label, href]) => <li key={href}><Link href={href} className="text-sm text-slate-400 transition-colors hover:text-indigo-300">{label}</Link></li>)}</ul></div>; }
