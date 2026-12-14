"use client";
import { ImagePlus, RotateCcw, ScanText } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { UserError, useErrorText } from "@/lib/errors";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/download";
import { acceptsImage } from "@/lib/image";
import { ErrorNotice, OutputPanel, ProcessButton } from "./workspace-ui";

const languages = [
  { id: "eng", label: "ocr.eng" },
  { id: "urd", label: "ocr.urd" },
  { id: "eng+urd", label: "ocr.engUrd" },
  { id: "hin", label: "ocr.hin" },
  { id: "ara", label: "ocr.ara" },
];
const statusLabels: Record<string, string> = { "loading tesseract core": "ocr.loadingCore", "initializing tesseract": "ocr.starting", "loading language traineddata": "ocr.languageData", "initializing api": "ocr.preparing", "recognizing text": "ocr.reading" };

export function OcrTool() {
  const t = useTranslations(); const errorText = useErrorText(); const [file, setFile] = useState<File>(); const [sourceUrl, setSourceUrl] = useState(""); const [language, setLanguage] = useState("eng"); const [loading, setLoading] = useState(false); const [status, setStatus] = useState(""); const [progress, setProgress] = useState(0); const [error, setError] = useState(""); const [output, setOutput] = useState(""); const [confidence, setConfidence] = useState(0);
  useEffect(() => () => { if (sourceUrl) URL.revokeObjectURL(sourceUrl); }, [sourceUrl]);

  function select(selected?: File) {
    setError(""); setOutput(""); if (!selected) return;
    if (!acceptsImage(selected)) return setError(t("ocr.wrongType"));
    if (selected.size > 20 * 1024 * 1024) return setError(t("ocr.tooBig"));
    setFile(selected); setSourceUrl(URL.createObjectURL(selected));
  }
  async function extract() {
    if (!file) return; setLoading(true); setError(""); setOutput(""); setProgress(0); setStatus("ocr.loadingCore");
    let worker: import("tesseract.js").Worker | undefined;
    try {
      const { createWorker } = await import("tesseract.js");
      worker = await createWorker(language, 1, { logger: (message) => { setStatus(statusLabels[message.status] ?? "ocr.working"); setProgress(Math.round(message.progress * 100)); } });
      const { data } = await worker.recognize(file);
      const text = data.text.trim(); if (!text) throw new UserError("ocr.noText");
      setOutput(text); setConfidence(Math.round(data.confidence));
    } catch (caught) { setError(errorText(caught, "ocr.failed")); }
    finally { await worker?.terminate(); setLoading(false); setStatus(""); }
  }
  function clear() { setFile(undefined); setSourceUrl(""); setOutput(""); setError(""); }

  return <div className="space-y-6"><ErrorNotice message={error} />
    <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">{t("ocr.info")}</div>
    <label className="group grid min-h-40 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-border bg-background p-6 text-center transition hover:border-primary/50 hover:bg-muted/40"><input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => { select(event.target.files?.[0]); event.target.value = ""; }} /><span><ImagePlus className="mx-auto size-8 text-primary transition-transform group-hover:scale-110" /><strong className="mt-3 block">{t("ocr.choose")}</strong><span className="mt-1 block text-sm text-muted-foreground">{t("ocr.accepts")}</span></span></label>
    {file && <>
      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <div className="overflow-hidden rounded-2xl border border-border bg-background"><div className="flex items-center justify-between border-b border-border px-4 py-3"><strong className="text-sm">{t("ocr.image")}</strong><span className="max-w-52 truncate text-xs text-muted-foreground">{file.name} · {formatBytes(file.size)}</span></div><div className="relative aspect-video bg-muted/40">{sourceUrl && <Image src={sourceUrl} alt={t("ocr.previewAlt")} fill unoptimized className="object-contain p-4" />}</div></div>
        <div className="grid content-start gap-4 rounded-2xl border border-border bg-muted/35 p-5"><label><span className="mb-2 block text-sm font-semibold">{t("ocr.language")}</span><select value={language} onChange={(event) => setLanguage(event.target.value)} className="h-11 w-full rounded-xl border border-border bg-surface px-3">{languages.map((item) => <option key={item.id} value={item.id}>{t(item.label)}</option>)}</select></label><ProcessButton onClick={extract} loading={loading}><ScanText size={17} />{loading ? t("ocr.extracting") : t("ocr.extract")}</ProcessButton><Button variant="ghost" onClick={clear} disabled={loading}><RotateCcw size={17} />{t("ocr.clear")}</Button></div>
      </div>
      {loading && <div className="space-y-2"><div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${Math.max(4, progress)}%` }} /></div><p className="text-sm text-muted-foreground">{status ? t(status) : ""}… {progress ? `${progress}%` : ""}</p></div>}
      {output && <OutputPanel output={output} filename="image-to-text-result.txt" title={t("ocr.title")} meta={t("ocr.meta", { count: output.length.toLocaleString(), confidence })} onReset={clear} />}
    </>}
  </div>;
}
