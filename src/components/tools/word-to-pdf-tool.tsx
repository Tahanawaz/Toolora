"use client";
import { Download, FileText, LoaderCircle, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { UserError, useErrorText } from "@/lib/errors";
import { Button } from "@/components/ui/button";
import { downloadBlob, formatBytes } from "@/lib/download";
import { ErrorNotice, ReadyBadge } from "./workspace-ui";

export function WordToPdfTool() {
  const t = useTranslations(); const errorText = useErrorText(); const previewRef = useRef<HTMLDivElement>(null); const [file, setFile] = useState<File>(); const [plainText, setPlainText] = useState(""); const [loading, setLoading] = useState(false); const [error, setError] = useState(""); const [result, setResult] = useState<Blob>();
  async function select(selected?: File) { setError(""); setResult(undefined); if (!selected) return; const extension = selected.name.split(".").pop()?.toLowerCase(); if (!extension || !["docx", "txt"].includes(extension)) return setError(t("word.wrongType")); if (selected.size > 15 * 1024 * 1024) return setError(t("word.tooBig")); setFile(selected); setPlainText(""); setLoading(true); try { const container = previewRef.current; if (!container) return; container.innerHTML = ""; if (extension === "txt") { const text = await selected.text(); setPlainText(text); const page = document.createElement("article"); page.className = "toolaura-text-page"; page.dir = "auto"; page.textContent = text; container.appendChild(page); } else { const { renderAsync } = await import("docx-preview"); await renderAsync(await selected.arrayBuffer(), container, container, { breakPages: true, renderHeaders: true, renderFooters: true, renderFootnotes: true, useBase64URL: true, inWrapper: true }); } } catch (caught) { setError(errorText(caught, "word.previewFail")); } finally { setLoading(false); } }
  async function convert() { if (!file || !previewRef.current) return; setLoading(true); setError(""); try { const { jsPDF } = await import("jspdf"); const pdf = new jsPDF({ unit: "pt", format: "a4", orientation: "portrait", compress: true }); if (plainText && pdfFontCanWrite(plainText)) { const margin = 44; const width = pdf.internal.pageSize.getWidth() - margin * 2; const height = pdf.internal.pageSize.getHeight() - margin * 2; pdf.setFont("helvetica", "normal"); pdf.setFontSize(11); const lines = pdf.splitTextToSize(plainText, width) as string[]; const lineHeight = 16; let y = margin; for (const line of lines) { if (y + lineHeight > height + margin) { pdf.addPage(); y = margin; } pdf.text(line, margin, y); y += lineHeight; } } else { const html2canvas = (await import("html2canvas")).default; const pages = Array.from(previewRef.current.querySelectorAll<HTMLElement>("section.docx")); const targets = pages.length ? pages : [previewRef.current]; let hasPdfPage = false; for (const target of targets) { const canvas = await html2canvas(target, { backgroundColor: "#ffffff", scale: 2, useCORS: true, logging: false, width: target.scrollWidth, height: target.scrollHeight, windowWidth: target.scrollWidth }); hasPdfPage = addCanvasToPdfPages(pdf, canvas, hasPdfPage); } } setResult(pdf.output("blob")); } catch (caught) { setError(errorText(caught, "word.generateFail")); } finally { setLoading(false); } }
  function clear() { setFile(undefined); setPlainText(""); setResult(undefined); setError(""); if (previewRef.current) previewRef.current.innerHTML = ""; }
  return <div className="space-y-6"><ErrorNotice message={error} /><div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-800 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">{t("word.info")}</div><label className="group grid min-h-40 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-border bg-background p-6 text-center transition hover:border-primary/50 hover:bg-muted/40"><input type="file" accept=".docx,.txt,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" className="sr-only" onChange={(event) => { void select(event.target.files?.[0]); event.target.value = ""; }} /><span><FileText className="mx-auto size-8 text-primary transition-transform group-hover:scale-110" /><strong className="mt-3 block">{t("word.choose")}</strong><span className="mt-1 block text-sm text-muted-foreground">{t("word.accepts")}</span></span></label>{file && <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/40 p-3"><span className="min-w-0"><strong className="block truncate text-sm">{file.name}</strong><span className="text-xs text-muted-foreground">{formatBytes(file.size)}</span></span>{loading && <LoaderCircle className="size-5 animate-spin text-primary" />}</div>}<div className="overflow-auto rounded-2xl border border-border bg-slate-200 p-4 dark:bg-slate-900"><div ref={previewRef} className="word-preview mx-auto min-h-64 max-w-[850px] text-slate-900"><div className="grid min-h-56 place-items-center rounded-xl bg-white text-sm text-slate-400">{t("word.placeholder")}</div></div></div><div className="flex flex-wrap gap-3"><Button onClick={convert} disabled={!file || loading}>{loading ? <LoaderCircle className="size-4 animate-spin" /> : null}{loading ? t("word.preparing") : t("word.convert")}</Button><Button variant="secondary" disabled={!result} onClick={() => result && downloadBlob(result, `${file?.name.replace(/\.(docx|txt)$/i, "") || "document"}-toolaura.pdf`)}><Download size={17} />{t("word.download")}</Button><Button variant="ghost" onClick={clear}><RotateCcw size={17} />{t("word.clear")}</Button></div>{result && <ReadyBadge title={t("word.ready")} details={<><span className="font-semibold">{`${file?.name.replace(/\.(docx|txt)$/i, "") || "document"}-toolaura.pdf`}</span> · {formatBytes(result.size)}</>} />}</div>;
}

/** jsPDF's built-in fonts only cover Western European characters. */
function pdfFontCanWrite(text: string) { return /^[\u0000-\u00ff€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]*$/.test(text); }

function addCanvasToPdfPages(pdf: import("jspdf").jsPDF, source: HTMLCanvasElement, hasPdfPage: boolean) {
  const margin = 30;
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const availableWidth = pageWidth - margin * 2;
  const availableHeight = pageHeight - margin * 2;
  const renderScale = availableWidth / source.width;
  const idealSliceHeight = Math.max(1, Math.floor(availableHeight / renderScale));
  for (let offsetY = 0; offsetY < source.height;) {
    const currentHeight = findSafeSliceHeight(source, offsetY, idealSliceHeight);
    const slice = document.createElement("canvas"); slice.width = source.width; slice.height = currentHeight;
    const context = slice.getContext("2d"); if (!context) throw new UserError("word.pageFail");
    context.fillStyle = "#ffffff"; context.fillRect(0, 0, slice.width, slice.height); context.drawImage(source, 0, offsetY, source.width, currentHeight, 0, 0, source.width, currentHeight);
    if (hasPdfPage) pdf.addPage();
    const renderedHeight = currentHeight * renderScale;
    pdf.addImage(slice.toDataURL("image/jpeg", .97), "JPEG", margin, margin, availableWidth, renderedHeight, undefined, "FAST");
    hasPdfPage = true;
    offsetY += currentHeight;
  }
  return hasPdfPage;
}

function findSafeSliceHeight(canvas: HTMLCanvasElement, offsetY: number, idealHeight: number) {
  const remaining = canvas.height - offsetY;
  if (remaining <= idealHeight) return remaining;
  const minimum = Math.floor(idealHeight * .78);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return idealHeight;
  try {
    const startY = offsetY + minimum;
    const searchHeight = Math.max(1, idealHeight - minimum);
    const pixels = context.getImageData(0, startY, canvas.width, searchHeight).data;
    for (let row = searchHeight - 1; row >= 0; row -= 2) {
      let darkSamples = 0;
      for (let x = 0; x < canvas.width; x += 8) { const pixel = (row * canvas.width + x) * 4; if (pixels[pixel] < 242 || pixels[pixel + 1] < 242 || pixels[pixel + 2] < 242) darkSamples++; }
      if (darkSamples <= 1) return minimum + row;
    }
  } catch { return idealHeight; }
  return idealHeight;
}
