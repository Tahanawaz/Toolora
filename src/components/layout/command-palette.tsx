"use client";
import { useTranslations } from "next-intl";
import { searchTools, useCatalog } from "@/i18n/catalog";
import { Link, useRouter } from "@/i18n/navigation";
import { CornerDownLeft, Search } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ToolIcon } from "@/components/tools/tool-icon";

const ease = [.22, 1, .36, 1] as const;

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations(); const { categories, allTools } = useCatalog(); const router = useRouter(); const reduce = useReducedMotion(); const listId = useId(); const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(""); const [active, setActive] = useState(0);
  const searching = query.trim().length >= 2;
  const results = useMemo(() => searching ? searchTools(allTools, query, 8) : allTools.filter((tool) => tool.popular), [query, searching, allTools]);

  function close() { setQuery(""); setActive(0); onClose(); }

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null; const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => { window.clearTimeout(timer); document.body.style.overflow = overflow; previous?.focus?.(); };
  }, [open]);
  useEffect(() => { if (open) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" }); }, [active, open, listId]);

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") { event.preventDefault(); close(); return; }
    if (!results.length) return;
    if (event.key === "ArrowDown") { event.preventDefault(); setActive((active + 1) % results.length); }
    else if (event.key === "ArrowUp") { event.preventDefault(); setActive((active - 1 + results.length) % results.length); }
    else if (event.key === "Enter") { event.preventDefault(); const tool = results[Math.min(active, results.length - 1)]; close(); router.push(`${tool.category.path}/${tool.slug}`); }
  }

  return <AnimatePresence>
    {open && <motion.div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[10vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .18 }} onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-slate-950/25 backdrop-blur-[3px] dark:bg-black/50" onClick={close} aria-hidden="true" />
      <motion.div role="dialog" aria-modal="true" aria-label={t("search.label")} initial={reduce ? false : { opacity: 0, y: -14, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: .985 }} transition={{ duration: .22, ease }} className="nav-glass glass-solid relative w-full max-w-xl overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border/70 px-4">
          <Search className="size-5 shrink-0 text-primary" aria-hidden="true" />
          <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} placeholder={t("search.placeholder", { count: allTools.length })} aria-label={t("search.label")} autoComplete="off" role="combobox" aria-expanded="true" aria-controls={listId} aria-activedescendant={results.length ? `${listId}-${Math.min(active, results.length - 1)}` : undefined} className="h-14 flex-1 bg-transparent text-base font-medium outline-none placeholder:text-muted-foreground/80" />
          <button type="button" onClick={close} className="rounded-md border border-border bg-muted/70 px-2 py-1 text-[11px] font-bold text-muted-foreground hover:text-foreground">Esc</button>
        </div>
        <p className="px-5 pb-1 pt-3 text-[11px] font-bold uppercase tracking-[.14em] text-muted-foreground">{searching ? t("search.results", { count: results.length }) : t("search.popular")}</p>
        <div id={listId} role="listbox" aria-label={t("search.tools")} className="max-h-[min(24rem,55vh)] overflow-y-auto px-2 pb-2">
          {results.map((tool, index) => <Link key={`${tool.category.id}-${tool.slug}`} id={`${listId}-${index}`} role="option" aria-selected={index === active} href={`${tool.category.path}/${tool.slug}`} onClick={close} onMouseMove={() => index !== active && setActive(index)} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors", index === active && "bg-muted/80")}>
            <span className={`tool-icon tool-icon-${tool.category.accent} !size-9 !rounded-xl`}><ToolIcon name={tool.icon} className="size-4" /></span>
            <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{tool.name}</span><span className="block truncate text-xs text-muted-foreground">{tool.description}</span></span>
            <span className="hidden shrink-0 rounded-full border border-border/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground sm:block">{tool.category.shortName}</span>
            <CornerDownLeft className={cn("size-4 shrink-0 text-muted-foreground transition-opacity", index === active ? "opacity-100" : "opacity-0")} aria-hidden="true" />
          </Link>)}
          {searching && !results.length && <p className="px-3 py-8 text-center text-sm text-muted-foreground">{t("search.noMatchHint", { query: query.trim() })}</p>}
          {!searching && <div className="mt-2 grid grid-cols-2 gap-1.5 border-t border-border/60 px-1 pt-3 sm:grid-cols-4">{categories.map((category) => <Link key={category.id} href={category.path} onClick={close} className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"><span className={`tool-icon tool-icon-${category.accent} !size-7 !rounded-lg`}><ToolIcon name={category.icon} className="size-3.5" /></span>{category.shortName}</Link>)}</div>}
        </div>
        <div className="hidden items-center gap-4 border-t border-border/60 px-5 py-2.5 text-xs text-muted-foreground sm:flex"><span className="flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd> {t("search.navigate")}</span><span className="flex items-center gap-1"><Kbd>↵</Kbd> {t("search.open")}</span><span className="flex items-center gap-1"><Kbd>esc</Kbd> {t("search.close")}</span></div>
      </motion.div>
    </motion.div>}
  </AnimatePresence>;
}

function Kbd({ children }: { children: React.ReactNode }) { return <kbd className="grid min-w-5 place-items-center rounded border border-border bg-muted/70 px-1 py-0.5 font-sans text-[10px] font-bold">{children}</kbd>; }
