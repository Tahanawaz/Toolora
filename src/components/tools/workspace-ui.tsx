"use client";
import { AlertCircle, Check, CheckCircle2, Clipboard, Download, LoaderCircle, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { downloadText } from "@/lib/download";

export function ActionBar({ output, filename = "toolaura-result.txt", onReset }: { output: string; filename?: string; onReset: () => void }) { const t = useTranslations(); const [copied, setCopied] = useState(false); const extension = filename.split(".").pop()?.toUpperCase() || "TXT"; async function copy() { try { await navigator.clipboard.writeText(output); setCopied(true); window.setTimeout(() => setCopied(false), 1500); } catch { setCopied(false); } } return <div className="flex flex-wrap gap-2"><Button onClick={copy} disabled={!output}>{copied ? <Check size={17} /> : <Clipboard size={17} />}{copied ? t("ui.copied") : t("ui.copy")}</Button><Button variant="secondary" onClick={() => downloadText(output, filename)} disabled={!output}><Download size={17} />{t("ui.download", { ext: extension })}</Button><Button variant="ghost" onClick={onReset}><RotateCcw size={17} />{t("ui.startOver")}</Button></div>; }
export function ProcessButton({ loading, children, onClick, disabled }: { loading?: boolean; children: React.ReactNode; onClick: () => void; disabled?: boolean }) { return <Button onClick={onClick} disabled={disabled || loading}>{loading && <LoaderCircle className="size-4 animate-spin" />}{children}</Button>; }
export function ErrorNotice({ message }: { message: string }) { const t = useTranslations(); return message ? <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm leading-6 text-red-700 shadow-sm dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"><AlertCircle className="mt-0.5 size-5 shrink-0" /><span><strong className="block font-extrabold">{t("ui.errorTitle")}</strong>{message}</span></div> : null; }

export function OutputPanel({ output, filename, onReset, title, meta, code = false, language }: { output: string; filename: string; onReset: () => void; title?: string; meta?: string; code?: boolean; language?: string }) {
  const t = useTranslations();
  // `language` stays the internal format name (it drives highlighting); only the badge is translated.
  const badges: Record<string, string> = { "DATE & TIME": t("ui.dateTime"), MATCHES: t("ui.matches"), COLOR: t("ui.color") };
  return <section aria-live="polite" className="result-shell overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_16px_45px_rgba(15,23,42,.08)]">
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/45 px-4 py-3.5 sm:px-5"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><CheckCircle2 className="size-5" /></span><span><strong className="block text-sm font-extrabold">{title ?? t("ui.result")}</strong><span className="block text-xs text-muted-foreground">{meta || t("ui.processed")}</span></span></div><span className="rounded-full border border-border bg-surface px-3 py-1 text-[.68rem] font-extrabold uppercase tracking-[.12em] text-muted-foreground">{language ? badges[language] ?? language : code ? t("ui.codeOutput") : t("ui.textOutput")}</span></header>
    <div className={code ? "result-code max-h-[32rem] overflow-auto bg-[#0b1020] p-5 font-mono text-[.82rem] leading-7 text-slate-200" : "max-h-[32rem] overflow-auto bg-background/70 p-5 text-[.95rem] leading-7"}>{code ? <HighlightedCode value={output} language={language} /> : <pre dir="auto" className="whitespace-pre-wrap break-words font-sans">{output}</pre>}</div>
    <footer className="border-t border-border bg-surface px-4 py-3.5 sm:px-5"><ActionBar output={output} filename={filename} onReset={onReset} /></footer>
  </section>;
}

export function ReadyBadge({ title, details }: { title: string; details: React.ReactNode }) { return <div className="flex items-start gap-3 rounded-2xl border border-emerald-300/80 bg-gradient-to-br from-emerald-50 to-white p-4 text-emerald-900 shadow-sm dark:border-emerald-900 dark:from-emerald-950/50 dark:to-surface dark:text-emerald-200"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-100 dark:bg-emerald-900"><CheckCircle2 className="size-5" /></span><span className="min-w-0"><strong className="block font-extrabold">{title}</strong><span className="mt-1 block text-sm leading-6 text-emerald-800/80 dark:text-emerald-300/80">{details}</span></span></div>; }

function HighlightedCode({ value, language }: { value: string; language?: string }) {
  if (language !== "JSON") return <pre className="whitespace-pre-wrap break-all">{value}</pre>;
  const tokens = value.split(/("(?:\\.|[^"\\])*"\s*:|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)/gi);
  return <pre className="whitespace-pre-wrap break-words">{tokens.map((token, index) => { let className = "text-slate-200"; if (/^".*"\s*:$/.test(token)) className = "text-sky-300"; else if (/^"/.test(token)) className = "text-emerald-300"; else if (/^(true|false|null)$/i.test(token)) className = "text-fuchsia-300"; else if (/^-?\d/.test(token)) className = "text-amber-300"; return <span className={className} key={`${index}-${token.slice(0, 8)}`}>{token}</span>; })}</pre>;
}
