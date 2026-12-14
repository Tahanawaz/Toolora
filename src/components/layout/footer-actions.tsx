"use client";
import { ArrowUp, Search } from "lucide-react";
import { useTranslations } from "next-intl";

export const OPEN_SEARCH_EVENT = "toolaura:open-search";

export function OpenSearchButton() {
  const t = useTranslations();
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))} className="group inline-flex h-11 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[.06] px-4 text-sm font-semibold text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10">
    <Search className="size-4 text-indigo-300" aria-hidden="true" />{t("footer.searchTools")}<kbd className="hidden rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-sans text-[10px] font-bold text-slate-400 sm:inline">Ctrl K</kbd>
  </button>;
}

export function BackToTop() {
  const t = useTranslations();
  return <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-400 transition-colors hover:border-white/20 hover:text-white">
    {t("footer.backToTop")}<ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
  </button>;
}
