import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** ToolAura mark: a T + A monogram inside an aura ring, with a small orbiting bead. */
export function LogoMark({ id = "ta", className }: { id?: string; className?: string }) {
  return <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-bg`} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse"><stop stopColor="#4f46e5" /><stop offset=".55" stopColor="#7c3aed" /><stop offset="1" stopColor="#db2777" /></linearGradient>
      <radialGradient id={`${id}-shine`} cx="12" cy="5" r="26" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      <linearGradient id={`${id}-ring`} x1="8" y1="8" x2="40" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".8" /><stop offset=".5" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#fff" stopOpacity=".65" /></linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="14" fill={`url(#${id}-bg)`} />
    <rect x="2" y="2" width="44" height="44" rx="14" fill={`url(#${id}-shine)`} />
    <g className="logo-ring">
      <circle cx="24" cy="25" r="15.5" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="80 17.4" transform="rotate(-62 24 25)" />
      <circle cx="39.3" cy="22.3" r="2.5" fill="#fbbf24" stroke="#fff" strokeOpacity=".9" strokeWidth=".8" />
    </g>
    <path d="M15.5 15.5h17" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" />
    <path d="M17 34.5 24 16.5 31 34.5" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20.4 28h7.2" stroke="#fff" strokeOpacity=".9" strokeWidth="3" strokeLinecap="round" />
  </svg>;
}

export function Logo({ id, onDark = false }: { id?: string; onDark?: boolean }) {
  const t = useTranslations();
  return <Link href="/" className="group inline-flex items-center gap-2.5" aria-label={t("nav.logo")}>
    <LogoMark id={id} className="size-9 shrink-0" />
    <span className="font-display text-[1.35rem] font-semibold tracking-[-.02em]">Tool<span className={onDark ? "text-violet-300" : "text-violet-600 dark:text-violet-400"}>Aura</span></span>
  </Link>;
}
