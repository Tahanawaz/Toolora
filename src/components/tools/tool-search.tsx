"use client";
import { useTranslations } from "next-intl";
import { searchTools, useCatalog } from "@/i18n/catalog";
import { Link, useRouter } from "@/i18n/navigation";
import { CornerDownLeft, Search, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ToolIcon } from "./tool-icon";

export function ToolSearch() {
  const t = useTranslations(); const { allTools } = useCatalog(); const router = useRouter(); const listId = useId(); const inputRef = useRef<HTMLInputElement>(null); const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(""); const [active, setActive] = useState(0); const [open, setOpen] = useState(true);
  const results = useMemo(() => searchTools(allTools, query, 7), [query, allTools]);
  const showResults = open && query.trim().length >= 2;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { const target = event.target as HTMLElement; const typing = target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName); if (event.key === "/" && !typing) { event.preventDefault(); inputRef.current?.focus(); } };
    const onPointer = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    window.addEventListener("keydown", onKey); document.addEventListener("pointerdown", onPointer);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onPointer); };
  }, []);

  useEffect(() => { if (showResults) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" }); }, [active, showResults, listId]);

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") { if (query) setQuery(""); else inputRef.current?.blur(); return; }
    if (!results.length) return;
    if (event.key === "ArrowDown") { event.preventDefault(); setOpen(true); setActive((active + 1) % results.length); }
    else if (event.key === "ArrowUp") { event.preventDefault(); setOpen(true); setActive((active - 1 + results.length) % results.length); }
    else if (event.key === "Enter") { event.preventDefault(); const tool = results[Math.min(active, results.length - 1)]; router.push(`${tool.category.path}/${tool.slug}`); }
  }

  return <div ref={rootRef} className="relative z-50 mx-auto w-full max-w-2xl text-left">
    <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-primary" />
    <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={onKeyDown} placeholder={t("search.placeholder", { count: allTools.length })} aria-label={t("search.label")} autoComplete="off" role="combobox" aria-expanded={showResults} aria-controls={listId} aria-autocomplete="list" aria-activedescendant={showResults && results.length ? `${listId}-${Math.min(active, results.length - 1)}` : undefined} className="h-15 w-full rounded-[1.15rem] border border-transparent bg-surface pl-13 pr-24 text-base font-medium shadow-sm outline-none transition placeholder:text-muted-foreground/80 focus:border-primary/30 focus:ring-4 focus:ring-primary/10" />
    {query ? <button onClick={() => { setQuery(""); inputRef.current?.focus(); }} className="absolute right-4 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:bg-muted" aria-label={t("search.clear")}><X size={17} /></button>
      : <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-md border border-border bg-muted px-2 py-1 font-sans text-[11px] font-bold text-muted-foreground sm:block">/</kbd>}
    {showResults && <div id={listId} role="listbox" aria-label={t("search.matching")} className="dropdown-in absolute inset-x-0 top-[calc(100%+.8rem)] z-[70] max-h-[26rem] overflow-y-auto rounded-2xl border border-border bg-surface p-2 shadow-2xl">
      {results.length ? results.map((tool, index) => <Link key={`${tool.category.id}-${tool.slug}`} id={`${listId}-${index}`} role="option" aria-selected={index === active} href={`${tool.category.path}/${tool.slug}`} onMouseEnter={() => setActive(index)} className={cn("group flex items-center gap-3 rounded-xl p-3 transition-colors", index === active && "bg-muted")}>
        <span className={`tool-icon tool-icon-${tool.category.accent} !size-9 !rounded-xl`}><ToolIcon name={tool.icon} className="size-4" /></span>
        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{tool.name}</span><span className="block truncate text-xs text-muted-foreground">{tool.category.name} · {tool.description}</span></span>
        {index === active && <CornerDownLeft className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
      </Link>) : <p className="p-4 text-center text-sm text-muted-foreground">{t("search.noMatch", { query })}</p>}
    </div>}
  </div>;
}
