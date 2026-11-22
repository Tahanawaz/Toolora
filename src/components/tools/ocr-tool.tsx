"use client";
import { ImagePlus, RotateCcw, ScanText } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/download";
import { acceptsImage } from "@/lib/image";
import { ErrorNotice, OutputPanel, ProcessButton } from "./workspace-ui";

const languages = [
  { id: "eng", label: "English" },
  { id: "urd", label: "Urdu" },
  { id: "eng+urd", label: "English + Urdu" },
  { id: "hin", label: "Hindi" },
  { id: "ara", label: "Arabic" },
];
const statusLabels: Record<string, string> = { "loading tesseract core": "Loading OCR engine", "initializing tesseract": "Starting OCR engine", "loading language traineddata": "Downloading language data", "initializing api": "Preparing", "recognizing text": "Reading text" };

export function OcrTool() {
  const [file, setFile] = useState<File>(); const [sourceUrl, setSourceUrl] = useState(""); const [language, setLanguage] = useState("eng"); const [loading, setLoading] = useState(false); const [status, setStatus] = useState(""); const [progress, setProgress] = useState(0); const [error, setError] = useState(""); const [output, setOutput] = useState(""); const [confidence, setConfidence] = useState(0);
  useEffect(() => () => { if (sourceUrl) URL.revokeObjectURL(sourceUrl); }, [sourceUrl]);

  function select(selected?: File) {
    setError(""); setOutput(""); if (!selected) return;
    if (!acceptsImage(selected)) return setError("Choose a JPG, PNG, or WebP image.");
    if (selected.size > 20 * 1024 * 1024) return setError("The maximum supported image size is 20 MB.");
    setFile(selected); setSourceUrl(URL.createObjectURL(selected));
  }
  async function extract() {
    if (!file) return; setLoading(true); setError(""); setOutput(""); setProgress(0); setStatus("Loading OCR engine");
    let worker: import("tesseract.js").Worker | undefined;
    try {
      const { createWorker } = await import("tesseract.js");
      worker = await createWorker(language, 1, { logger: (message) => { setStatus(statusLabels[message.status] ?? "Working"); setProgress(Math.round(message.progress * 100)); } });
      const { data } = await worker.recognize(file);
      const text = data.text.trim(); if (!text) throw new Error("No readable text was found. Try a sharper, well-lit image with larger text.");
      setOutput(text); setConfidence(Math.round(data.confidence));
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Text could not be extracted from this image."); }
    finally { await worker?.terminate(); setLoading(false); setStatus(""); }
  }
  function clear() { setFile(undefined); setSourceUrl(""); setOutput(""); setError(""); }

  return <div className="space-y-6"><ErrorNotice message={error} />
    <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">The OCR engine and language data download on first use, then your image is read on your device and is not uploaded. Printed text works best; handwriting and stylized fonts may not be recognized accurately.</div>
    <label className="group grid min-h-40 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-border bg-background p-6 text-center transition hover:border-primary/50 hover:bg-muted/40"><input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => { select(event.target.files?.[0]); event.target.value = ""; }} /><span><ImagePlus className="mx-auto size-8 text-primary transition-transform group-hover:scale-110" /><strong className="mt-3 block">Choose an image with text</strong><span className="mt-1 block text-sm text-muted-foreground">JPG, PNG, or WebP · maximum 20 MB · processed locally</span></span></label>
    {file && <>
      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <div className="overflow-hidden rounded-2xl border border-border bg-background"><div className="flex items-center justify-between border-b border-border px-4 py-3"><strong className="text-sm">Image</strong><span className="max-w-52 truncate text-xs text-muted-foreground">{file.name} · {formatBytes(file.size)}</span></div><div className="relative aspect-video bg-muted/40">{sourceUrl && <Image src={sourceUrl} alt="Selected image preview" fill unoptimized className="object-contain p-4" />}</div></div>
        <div className="grid content-start gap-4 rounded-2xl border border-border bg-muted/35 p-5"><label><span className="mb-2 block text-sm font-semibold">Text language</span><select value={language} onChange={(event) => setLanguage(event.target.value)} className="h-11 w-full rounded-xl border border-border bg-surface px-3">{languages.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label><ProcessButton onClick={extract} loading={loading}><ScanText size={17} />{loading ? "Extracting…" : "Extract text"}</ProcessButton><Button variant="ghost" onClick={clear} disabled={loading}><RotateCcw size={17} />Clear</Button></div>
      </div>
      {loading && <div className="space-y-2"><div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${Math.max(4, progress)}%` }} /></div><p className="text-sm text-muted-foreground">{status}… {progress ? `${progress}%` : ""}</p></div>}
      {output && <OutputPanel output={output} filename="image-to-text-result.txt" title="Text extracted" meta={`${output.length.toLocaleString()} characters · ${confidence}% average confidence`} onReset={clear} />}
    </>}
  </div>;
}
