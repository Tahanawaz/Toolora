"use client";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useCatalog } from "@/i18n/catalog";
import { Link, usePathname } from "@/i18n/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, LayoutGrid, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CategoryId } from "@/config/tools";
import { cn } from "@/lib/utils";
import { ToolIcon } from "@/components/tools/tool-icon";
import { CommandPalette } from "./command-palette";
import { OPEN_SEARCH_EVENT } from "./footer-actions";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const ease = [.22, 1, .36, 1] as const;

export function Header() {
  const t = useTranslations(); const { categories, allTools } = useCatalog(); const pathname = usePathname(); const reduce = useReducedMotion();
  // Menus belong to the page they were opened on, so any navigation (including Back) closes them.
  const [mobileOn, setMobileOn] = useState<string | null>(null); const mobileOpen = mobileOn === pathname;
  const [menu, setMenu] = useState<{ id: CategoryId; path: string } | null>(null); const menuId = menu?.path === pathname ? menu.id : null;
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const openTimer = useRef<number | undefined>(undefined); const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 12); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) { event.preventDefault(); setMenu(null); setMobileOn(null); setSearchOpen(true); }
      else if (event.key === "Escape") { setMenu(null); setMobileOn(null); }
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { const open = () => { setMenu(null); setMobileOn(null); setSearchOpen(true); }; window.addEventListener(OPEN_SEARCH_EVENT, open); return () => window.removeEventListener(OPEN_SEARCH_EVENT, open); }, []);
  useEffect(() => () => { window.clearTimeout(openTimer.current); window.clearTimeout(closeTimer.current); }, []);

  function openMenu(id: CategoryId) {
    window.clearTimeout(closeTimer.current); window.clearTimeout(openTimer.current);
    if (menuId) setMenu({ id, path: pathname }); else openTimer.current = window.setTimeout(() => setMenu({ id, path: pathname }), 90);
  }
  function scheduleClose() { window.clearTimeout(openTimer.current); window.clearTimeout(closeTimer.current); closeTimer.current = window.setTimeout(() => setMenu(null), 160); }
  function keepOpen() { window.clearTimeout(closeTimer.current); }

  const active = categories.find((category) => pathname === category.path || pathname.startsWith(`${category.path}/`))?.id;
  const menuCategory = categories.find((category) => category.id === menuId);
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 380, damping: 34 };

  return <header className={cn("sticky top-0 z-50 transition-[padding] duration-300", scrolled ? "py-2" : "py-3")}>
    <div className={cn("nav-glass container flex items-center justify-between gap-3 px-3 transition-all duration-300 sm:px-4", scrolled ? "nav-glass-scrolled h-14" : "h-16")}>
      <Logo id="logo-header" />

      <nav className="hidden items-center gap-0.5 rounded-2xl bg-muted/45 p-1 lg:flex" aria-label={t("nav.primary")} onMouseLeave={scheduleClose}>
        {categories.map((category) => {
          const current = active === category.id, expanded = menuId === category.id;
          return <Link key={category.id} href={category.path} aria-current={current ? "page" : undefined} aria-expanded={expanded} aria-haspopup="true" onMouseEnter={() => openMenu(category.id)} onFocus={() => openMenu(category.id)} className={cn("group relative flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-200", current || expanded ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
            {current && <motion.span layoutId="nav-pill" transition={spring} className="absolute inset-0 rounded-xl bg-surface shadow-[0_2px_10px_-4px_rgba(31,38,91,.18),inset_0_1px_0_rgba(255,255,255,.7)] dark:shadow-[0_2px_10px_-4px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.05)]"><span className="absolute inset-x-4 -bottom-px h-px rounded-full bg-linear-to-r from-transparent via-indigo-400/70 to-transparent" /></motion.span>}
            {!current && expanded && <span className="absolute inset-0 rounded-xl bg-surface/60" />}
            <span className={cn(`tool-icon tool-icon-${category.accent} relative !size-6 !rounded-lg transition-all duration-300 group-hover:-translate-y-px`, !current && "opacity-75 saturate-[.8] group-hover:opacity-100 group-hover:saturate-100")}><ToolIcon name={category.icon} className="size-3.5" /></span>
            <span className="relative">{category.shortName}</span>
            <ChevronDown className={cn("relative size-3.5 text-muted-foreground/70 transition-transform duration-300", expanded && "rotate-180 text-foreground")} aria-hidden="true" />
          </Link>;
        })}
      </nav>

      <div className="flex items-center gap-1.5">
        <button type="button" onClick={() => setSearchOpen(true)} className="hidden h-10 w-52 items-center gap-2.5 rounded-xl border border-border/70 bg-muted/40 px-3 text-sm text-muted-foreground transition-colors hover:border-border hover:bg-muted/80 hover:text-foreground xl:flex"><Search className="size-4" aria-hidden="true" /><span className="flex-1 text-left">{t("nav.searchShort")}</span><kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-sans text-[10px] font-bold">Ctrl K</kbd></button>
        <button type="button" onClick={() => setSearchOpen(true)} aria-label={t("nav.searchLabel")} className="nav-icon-btn grid size-10 place-items-center rounded-xl xl:hidden"><Search size={18} /></button>
        <Link href="/#all-tools" className="group hidden items-center gap-2 rounded-xl border border-primary/15 bg-primary/[.07] py-2 pl-3.5 pr-2.5 text-sm font-bold text-primary transition-all duration-300 hover:border-primary/25 hover:bg-primary/[.12] sm:inline-flex">
          {t("nav.allTools")}<span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-extrabold tabular-nums">{allTools.length}</span><ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
        <span className="mx-0.5 hidden h-5 w-px bg-border sm:block" />
        <LanguageSwitcher />
        <ThemeToggle />
        <button className="nav-icon-btn grid size-10 place-items-center rounded-xl lg:hidden" aria-label={mobileOpen ? t("nav.closeMenu") : t("nav.openMenu")} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOn(mobileOpen ? null : pathname)}>
          <AnimatePresence mode="wait" initial={false}><motion.span key={mobileOpen ? "close" : "open"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: .15 }}>{mobileOpen ? <X size={20} /> : <Menu size={20} />}</motion.span></AnimatePresence>
        </button>
      </div>
    </div>

    {/* Desktop mega menu */}
    <AnimatePresence>
      {menuCategory && <motion.div key="mega" className="absolute inset-x-0 top-full hidden pt-2 lg:block" onMouseEnter={keepOpen} onMouseLeave={scheduleClose} initial={reduce ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }} transition={{ duration: .2, ease }}>
        <div className="container">
          <div className="nav-glass glass-solid mx-auto grid max-w-5xl grid-cols-[1fr_15rem] gap-2 p-2.5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul key={menuCategory.id} className="grid content-start grid-cols-3 gap-0.5 p-1" initial={reduce ? false : { opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, x: -6 }} transition={{ duration: .16, ease }}>
                {menuCategory.tools.map((tool) => <li key={tool.slug}><Link href={`${menuCategory.path}/${tool.slug}`} className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-muted/70">
                  <span className={`tool-icon tool-icon-${menuCategory.accent} !size-8 !rounded-[.65rem] shrink-0 transition-transform duration-300 group-hover:scale-105`}><ToolIcon name={tool.icon} className="size-4" /></span>
                  <span className="min-w-0"><span className="flex items-center gap-1.5 text-sm font-semibold"><span className="truncate">{tool.name}</span>{tool.popular && <span className="size-1.5 shrink-0 rounded-full bg-amber-400" title={t("nav.popular")} />}</span><span className="block truncate text-xs text-muted-foreground">{tool.description}</span></span>
                </Link></li>)}
              </motion.ul>
            </AnimatePresence>
            <Link href={menuCategory.path} className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-muted/50 p-5 transition-colors hover:bg-muted/80">
              <span className="relative">
                <span className={`tool-icon tool-icon-${menuCategory.accent} !size-11 !rounded-xl`}><ToolIcon name={menuCategory.icon} className="size-5" /></span>
                <strong className="mt-4 block text-base font-extrabold tracking-tight">{menuCategory.name}</strong>
                <span className="mt-1.5 block text-xs leading-5 text-muted-foreground">{menuCategory.description}</span>
              </span>
              <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">{t("nav.browseAll", { count: menuCategory.tools.length })}<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </motion.div>}
    </AnimatePresence>

    {/* Mobile menu */}
    <AnimatePresence>
      {mobileOpen && <motion.nav id="mobile-navigation" aria-label={t("nav.mobile")} initial={reduce ? false : { opacity: 0, y: -10, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: .98 }} transition={{ duration: .2, ease }} className="nav-glass container mt-2 grid origin-top gap-1 p-2.5 lg:hidden">
        <button type="button" onClick={() => { setMobileOn(null); setSearchOpen(true); }} className="mb-1 flex h-11 items-center gap-2.5 rounded-xl border border-border/70 bg-muted/40 px-3 text-sm text-muted-foreground"><Search className="size-4" aria-hidden="true" />{t("nav.searchCount", { count: allTools.length })}</button>
        {[...categories.map((category) => ({ key: category.id, href: category.path, label: category.name, meta: t("nav.toolsCount", { count: category.tools.length }), icon: <span className={`tool-icon tool-icon-${category.accent} !size-9 !rounded-xl`}><ToolIcon name={category.icon} className="size-4" /></span>, current: active === category.id })), { key: "all", href: "/#all-tools", label: t("nav.allTools"), meta: t("nav.toolsCount", { count: allTools.length }), icon: <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary"><LayoutGrid className="size-4" /></span>, current: false }].map((item, index) =>
          <motion.div key={item.key} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .03 * index + .05 }}>
            <Link href={item.href} onClick={() => setMobileOn(null)} aria-current={item.current ? "page" : undefined} className={cn("group flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors hover:bg-muted/80", item.current && "bg-muted")}>{item.icon}<span className="flex-1">{item.label}</span><span className="text-xs font-medium text-muted-foreground">{item.meta}</span><ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
          </motion.div>)}
      </motion.nav>}
    </AnimatePresence>

    <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
  </header>;
}
