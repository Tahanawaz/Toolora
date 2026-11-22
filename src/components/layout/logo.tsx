import Link from "next/link";

/** ToolAura mark: a T + A monogram inside an aura ring, with a spark. */
export function LogoMark({ id = "ta", className }: { id?: string; className?: string }) {
  return <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-bg`} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse"><stop stopColor="#4f46e5" /><stop offset=".55" stopColor="#7c3aed" /><stop offset="1" stopColor="#db2777" /></linearGradient>
      <radialGradient id={`${id}-shine`} cx="12" cy="5" r="26" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${id}-aura`} cx="24" cy="25" r="17" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".3" /><stop offset=".6" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      <linearGradient id={`${id}-ring`} x1="8" y1="8" x2="40" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".85" /><stop offset=".5" stopColor="#fff" stopOpacity=".15" /><stop offset="1" stopColor="#fff" stopOpacity=".7" /></linearGradient>
      <linearGradient id={`${id}-spark`} x1="33" y1="4" x2="43" y2="15" gradientUnits="userSpaceOnUse"><stop stopColor="#fff7d6" /><stop offset="1" stopColor="#fbbf24" /></linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="14" fill={`url(#${id}-bg)`} />
    <rect x="2" y="2" width="44" height="44" rx="14" fill={`url(#${id}-shine)`} />
    <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="13.25" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="1.5" />
    <circle cx="24" cy="25" r="17" fill={`url(#${id}-aura)`} className="logo-aura" />
    <g className="logo-ring"><circle cx="24" cy="25" r="15.5" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="80 17.4" transform="rotate(-62 24 25)" /></g>
    <path d="M15.5 15.5h17" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" />
    <path d="M17 34.5 24 16.5 31 34.5" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20.4 28h7.2" stroke="#fff" strokeOpacity=".9" strokeWidth="3" strokeLinecap="round" />
    <path d="M38 5.6l1.3 3.3 3.3 1.3-3.3 1.3-1.3 3.3-1.3-3.3-3.3-1.3 3.3-1.3z" fill={`url(#${id}-spark)`} className="logo-spark" />
  </svg>;
}

export function Logo({ id }: { id?: string }) {
  return <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="ToolAura home">
    <span className="relative grid size-10 place-items-center">
      <span className="logo-halo absolute -inset-1 rounded-[16px] bg-linear-to-br from-indigo-500/45 via-violet-500/40 to-pink-500/45 blur-md" />
      <LogoMark id={id} className="relative size-10 drop-shadow-[0_6px_14px_rgba(124,58,237,.35)] transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-6 group-hover:scale-105" />
    </span>
    <span className="leading-none"><span className="block text-xl font-extrabold tracking-[-.04em]">Tool<span className="bg-linear-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">Aura</span></span><span className="mt-1 hidden text-[9px] font-bold uppercase tracking-[.2em] text-muted-foreground sm:block">Smart utility suite</span></span>
  </Link>;
}
