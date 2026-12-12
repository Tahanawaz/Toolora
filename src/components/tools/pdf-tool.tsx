"use client";
import { ArrowDown, ArrowUp, Download, FilePlus2, LoaderCircle, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { downloadBlob, formatBytes } from "@/lib/download";
import { ErrorNotice, ReadyBadge } from "./workspace-ui";

let toolkitPromise: ReturnType<typeof import("pdfstudio")["createPdfToolkit"]> | undefined;
async function toolkit() { const { createPdfToolkit } = await import("pdfstudio"); toolkitPromise ??= createPdfToolkit(); return toolkitPromise; }

export function PdfTool({ slug }: { slug: string }) {
  const imageInput = slug === "jpg-to-pdf"; const multiple = slug === "merge-pdf" || imageInput;
  const [files, setFiles] = useState<File[]>([]); const [range, setRange] = useState("1"); const [angle, setAngle] = useState(90); const [password, setPassword] = useState(""); const [watermark, setWatermark] = useState("CONFIDENTIAL"); const [opacity, setOpacity] = useState(.28); const [quality, setQuality] = useState(.88); const [loading, setLoading] = useState(false); const [error, setError] = useState(""); const [result, setResult] = useState<Blob>(); const [resultName, setResultName] = useState(""); const [note, setNote] = useState(""); const [targetKb, setTargetKb] = useState(""); const [shortfall, setShortfall] = useState(false);
  function select(selected: FileList | null) { if (!selected) return; const incoming = Array.from(selected); const valid = incoming.filter((file) => imageInput ? ["image/jpeg", "image/png"].includes(file.type) : file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")); if (valid.length !== incoming.length) setError(imageInput ? "Only JPG and PNG images are supported." : "Only PDF files are supported."); else setError(""); const max = valid.find((file) => file.size > 50 * 1024 * 1024); if (max) return setError(`${max.name} is larger than the 50 MB per-file limit.`); setFiles(multiple ? [...files, ...valid] : valid.slice(0, 1)); setResult(undefined); setNote(""); setShortfall(false); }
  function changed() { setResult(undefined); setNote(""); setShortfall(false); }
  function move(index: number, direction: -1 | 1) { const next = [...files]; const target = index + direction; if (target < 0 || target >= next.length) return; [next[index], next[target]] = [next[target], next[index]]; setFiles(next); changed(); }
  async function process(exactSize = false) { if (!files.length) return; setLoading(true); setError(""); setNote(""); setShortfall(false); setResult(undefined); try { let bytes: Uint8Array; const filename = `${slug}-toolaura.pdf`;
    switch (slug) {
      case "merge-pdf": { if (files.length < 2) throw new Error("Choose at least two PDF files to merge."); const pdf = await toolkit(); bytes = await pdf.merge(files); break; }
      case "split-pdf": { const pdf = await toolkit(); bytes = await pdf.extractPages(files[0], { pages: range }); break; }
      case "compress-pdf": {
        const original = files[0], target = targetKb.trim() ? Number(targetKb) * 1024 : 0;
        if (targetKb.trim() && !(target >= 1024)) throw new Error("Enter a target size of at least 1 KB, or leave it empty.");
        if (target && original.size <= target) { bytes = new Uint8Array(await original.arrayBuffer()); setNote(`Original kept: it is already under ${formatBytes(target)}.`); break; }
        const pdf = await toolkit(); bytes = await pdf.compress(original);
        // A PDF with security restrictions is only repacked: changing its pictures or pages would strip the protection.
        const { PDFDocument: Reader } = await import("pdf-lib"); const restricted = (await Reader.load(await original.arrayBuffer(), { ignoreEncryption: true, updateMetadata: false })).isEncrypted;
        // With a target, shrink the pictures inside the PDF one gentle step at a time. Text and drawings are never touched.
        for (const step of !target || restricted ? [] : exactSize ? [...imageSteps, ...lowImageSteps] : imageSteps) {
          if (bytes.byteLength <= target) break;
          const candidate = await pdf.compress(await recompressImages(original, step));
          if (candidate.byteLength < bytes.byteLength) bytes = candidate;
        }
        // Asked for the exact size and pictures alone were not enough: save whole pages as images.
        const flattened = exactSize && !restricted && bytes.byteLength > target; if (flattened) bytes = await compressToTarget(original, target);
        // Never hand back a file larger than the one that was chosen.
        if (bytes.byteLength >= original.size) bytes = new Uint8Array(await original.arrayBuffer());
        const saved = original.size - bytes.byteLength;
        const summary = saved > 0 ? `Saved ${formatBytes(saved)} (${Math.round(saved / original.size * 100)}%).` : "This PDF is already efficiently encoded, so the original was kept.";
        const missed = Boolean(target) && bytes.byteLength > target; setShortfall(missed && !restricted);
        setNote(restricted && missed ? `${summary} This PDF has security restrictions, so it cannot be made smaller. Use Unlock PDF with its password first, then compress it.` : missed ? `${summary} It could not reach ${formatBytes(target)} without spoiling the quality.` : flattened ? `${summary} Pages were saved as images to reach your size, so text can no longer be selected.` : exactSize ? `${summary} Picture quality was lowered to reach your size; text is still sharp.` : summary); break;
      }
      case "jpg-to-pdf": { const { imagesToPdf } = await import("pdfstudio"); const jpegFiles = await Promise.all(files.map(toJpegFile)); bytes = await imagesToPdf(jpegFiles, { dpi: 144 }); break; }
      case "pdf-to-jpg": { const blob = await renderPdfToImages(files[0], quality, range); setResult(blob); setResultName(blob.type === "application/zip" ? "pdf-pages-toolaura.zip" : "pdf-page-toolaura.jpg"); setNote("Pages were rendered locally in your browser."); return; }
      case "rotate-pdf": { const pdf = await toolkit(); bytes = await pdf.rotate(files[0], { angle: angle as 90 | 180 | 270, pages: range || undefined }); break; }
      case "organize-pdf": { const pdf = await toolkit(); bytes = await pdf.extractPages(files[0], { pages: range }); break; }
      case "watermark-pdf": { if (!watermark.trim()) throw new Error("Enter the watermark text."); const pdf = await toolkit(); bytes = await pdf.watermark(files[0], await buildWatermarkStamp(files[0], watermark.trim(), opacity), { repeat: 1 }); break; }
      case "protect-pdf": { if (password.length < 4) throw new Error("Use a password with at least 4 characters."); const pdf = await toolkit(); bytes = await pdf.lock(files[0], { userPassword: password, ownerPassword: password, keyLength: 256 }); setNote("AES-256 password protection was applied locally using QPDF."); break; }
      case "unlock-pdf": { if (!password) throw new Error("Enter the current PDF password."); const pdf = await toolkit(); bytes = await pdf.unlock(files[0], { password }); setNote("Password protection was removed after successful authentication."); break; }
      default: throw new Error("This PDF operation is unavailable.");
    }
    setResult(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })); setResultName(filename);
  } catch (caught) { setError(caught instanceof Error ? caught.message : "Unable to process this PDF."); } finally { setLoading(false); } }
  const needsRange = ["split-pdf", "rotate-pdf", "organize-pdf", "pdf-to-jpg"].includes(slug);
  return <div className="space-y-6"><ErrorNotice message={error} /><label className="group grid min-h-40 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-border bg-background p-6 text-center transition hover:border-primary/50 hover:bg-muted/40"><input type="file" multiple={multiple} accept={imageInput ? "image/jpeg,image/png" : "application/pdf"} className="sr-only" onChange={(event) => { select(event.target.files); event.target.value = ""; }} /><span><FilePlus2 className="mx-auto size-8 text-primary transition-transform group-hover:scale-110" /><strong className="mt-3 block">Choose {multiple ? "files" : "a file"}</strong><span className="mt-1 block text-sm text-muted-foreground">{imageInput ? "JPG or PNG" : "PDF"} · up to 50 MB each · processed locally</span></span></label>{files.length > 0 && <><div className="space-y-2">{files.map((file, index) => <div key={`${file.name}-${index}`} className="flex items-center gap-3 rounded-xl border border-border bg-background p-3"><span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-xs font-black text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{index + 1}</span><span className="min-w-0 flex-1"><strong className="block truncate text-sm">{file.name}</strong><span className="text-xs text-muted-foreground">{formatBytes(file.size)}</span></span>{multiple && <><button onClick={() => move(index, -1)} disabled={index === 0} className="p-2 disabled:opacity-25" aria-label="Move up"><ArrowUp size={16} /></button><button onClick={() => move(index, 1)} disabled={index === files.length - 1} className="p-2 disabled:opacity-25" aria-label="Move down"><ArrowDown size={16} /></button></>}<button onClick={() => { setFiles(files.filter((_, item) => item !== index)); changed(); }} className="p-2 text-red-500" aria-label="Remove"><Trash2 size={16} /></button></div>)}</div><div className="grid gap-4 rounded-2xl border border-border bg-muted/35 p-5 sm:grid-cols-2">{needsRange && <label><span className="mb-2 block text-sm font-semibold">{slug === "organize-pdf" ? "New page order" : "Page selection"}</span><input value={range} onChange={(event) => { setRange(event.target.value); changed(); }} placeholder="1-3,5 or z-1" className="h-11 w-full rounded-xl border border-border bg-surface px-3" /><span className="mt-1 block text-xs text-muted-foreground">Examples: 1-3,5 · z means last page · z-1 reverses all pages</span></label>}{slug === "compress-pdf" && <label><span className="mb-2 block text-sm font-semibold">Target size (KB)</span><input type="number" min="1" value={targetKb} onChange={(event) => { setTargetKb(event.target.value); changed(); }} placeholder="e.g. 500" className="h-11 w-full rounded-xl border border-border bg-surface px-3" /><span className="mt-1 block text-xs text-muted-foreground">1 MB = 1024 KB. Text stays sharp and pictures stay in good quality, so very small sizes may not be reachable.</span></label>}{slug === "rotate-pdf" && <label><span className="mb-2 block text-sm font-semibold">Rotation</span><select value={angle} onChange={(event) => { setAngle(Number(event.target.value)); changed(); }} className="h-11 w-full rounded-xl border border-border bg-surface px-3"><option value={90}>90° clockwise</option><option value={180}>180°</option><option value={270}>270° clockwise</option></select></label>}{slug === "watermark-pdf" && <><label><span className="mb-2 block text-sm font-semibold">Watermark text</span><input value={watermark} onChange={(event) => { setWatermark(event.target.value); changed(); }} maxLength={80} className="h-11 w-full rounded-xl border border-border bg-surface px-3" /></label><label><span className="mb-2 flex justify-between text-sm font-semibold"><span>Opacity</span><span>{Math.round(opacity * 100)}%</span></span><input type="range" min=".1" max=".8" step=".05" value={opacity} onChange={(event) => { setOpacity(Number(event.target.value)); changed(); }} className="w-full accent-indigo-600" /></label></>}{["protect-pdf", "unlock-pdf"].includes(slug) && <label><span className="mb-2 block text-sm font-semibold">{slug === "protect-pdf" ? "New password" : "Current password"}</span><input type="password" value={password} onChange={(event) => { setPassword(event.target.value); changed(); }} autoComplete="new-password" className="h-11 w-full rounded-xl border border-border bg-surface px-3" /></label>}{slug === "pdf-to-jpg" && <label><span className="mb-2 flex justify-between text-sm font-semibold"><span>JPG quality</span><span>{Math.round(quality * 100)}%</span></span><input type="range" min=".3" max="1" step=".05" value={quality} onChange={(event) => { setQuality(Number(event.target.value)); changed(); }} className="w-full accent-indigo-600" /></label>}</div><div className="flex flex-wrap gap-3"><Button onClick={() => process()} disabled={loading}>{loading ? <LoaderCircle className="size-4 animate-spin" /> : null}{loading ? "Processing locally…" : "Process PDF"}</Button><Button variant="secondary" disabled={!result} onClick={() => result && downloadBlob(result, resultName)}><Download size={17} />Download result</Button><Button variant="ghost" onClick={() => { setFiles([]); setResult(undefined); setError(""); setNote(""); setShortfall(false); }}><RotateCcw size={17} />Clear</Button></div>{result && <ReadyBadge title="Result ready to download" details={<><span className="font-semibold">{resultName}</span> · {formatBytes(result.size)}{note ? ` · ${note}` : ""}</>} />}{shortfall && result && <div role="status" className="space-y-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200"><p><strong>The file is {formatBytes(result.size)}, above your {targetKb} KB.</strong> The download above keeps good quality. If the exact size matters more, make it smaller with lower quality.</p><Button onClick={() => process(true)} disabled={loading}>{loading ? <LoaderCircle className="size-4 animate-spin" /> : null}Make it under {targetKb} KB</Button></div>}{!result && note && <p className="text-sm text-muted-foreground">{note}</p>}</>}</div>;
}

/** The watermark is drawn as a picture, not as PDF text, so it cannot be selected or copied with the mouse. It also allows any script the browser can draw. */
async function buildWatermarkStamp(file: File, text: string, opacity: number) {
  const { PDFDocument, degrees } = await import("pdf-lib");
  const first = (await PDFDocument.load(await file.arrayBuffer())).getPage(0);
  const width = first.getWidth(), height = first.getHeight();
  const size = Math.max(28, Math.min(72, width / 8)), scale = 4;
  const canvas = window.document.createElement("canvas"); const context = canvas.getContext("2d"); if (!context) throw new Error("Canvas is unavailable in this browser.");
  const font = `700 ${size * scale}px Helvetica, Arial, sans-serif`;
  context.font = font; canvas.width = Math.ceil(context.measureText(text).width + size * scale * .4); canvas.height = Math.ceil(size * scale * 1.6);
  context.font = font; context.fillStyle = "#5940bf"; context.textAlign = "center"; context.textBaseline = "middle"; context.fillText(text, canvas.width / 2, canvas.height / 2);
  const stamp = await PDFDocument.create(); const page = stamp.addPage([width, height]);
  const image = await stamp.embedPng(canvas.toDataURL("image/png"));
  // Shrink long text so it stays on the page, then centre the tilted image.
  const fit = Math.min(1, width * .95 / (canvas.width / scale)), drawWidth = canvas.width / scale * fit, drawHeight = canvas.height / scale * fit;
  const angle = -35, radians = angle * Math.PI / 180;
  page.drawImage(image, { x: width / 2 - (drawWidth * Math.cos(radians) - drawHeight * Math.sin(radians)) / 2, y: height / 2 - (drawWidth * Math.sin(radians) + drawHeight * Math.cos(radians)) / 2, width: drawWidth, height: drawHeight, rotate: degrees(angle), opacity });
  return stamp.save();
}

/** Allowed picture settings, best first. The last one is the quality floor: [dots per inch, JPEG quality]. */
const imageSteps = [[220, .92], [200, .88], [170, .85], [150, .82]] as const;

/** Stronger settings, used only when the user asks for the exact size. */
const lowImageSteps = [[120, .7], [96, .55], [72, .45], [55, .35]] as const;
/** Whole-page settings, best first: [render scale, JPEG quality]. The last resort. */
const pageSteps = [[2, .7], [1.6, .65], [1.4, .55], [1.2, .5], [1, .45], [.8, .4], [.65, .35], [.5, .25]] as const;

/** Re-saves every page as a JPEG, picking the best step that fits under the target size. */
async function compressToTarget(file: File, targetBytes: number) {
  const pdfjs = await import("pdfjs-dist"); pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
  const { PDFDocument } = await import("pdf-lib");
  const loadingTask = pdfjs.getDocument({ data: await file.arrayBuffer() });
  try {
    const source = await loadingTask.promise;
    const build = async ([scale, quality]: readonly [number, number]) => {
      const output = await PDFDocument.create();
      for (let number = 1; number <= source.numPages; number++) {
        const page = await source.getPage(number); const viewport = page.getViewport({ scale }); const size = page.getViewport({ scale: 1 });
        const canvas = window.document.createElement("canvas"); canvas.width = Math.max(1, Math.floor(viewport.width)); canvas.height = Math.max(1, Math.floor(viewport.height));
        const context = canvas.getContext("2d"); if (!context) throw new Error("Canvas rendering is unavailable.");
        await page.render({ canvas, canvasContext: context, viewport }).promise;
        const image = await output.embedJpg(canvas.toDataURL("image/jpeg", quality));
        output.addPage([size.width, size.height]).drawImage(image, { x: 0, y: 0, width: size.width, height: size.height });
        canvas.width = canvas.height = 0;
      }
      return output.save();
    };
    let low = 0, high = pageSteps.length - 1; let best: Uint8Array | undefined; let smallest = Infinity;
    while (low <= high) {
      const middle = (low + high) >> 1; const candidate = await build(pageSteps[middle]);
      smallest = Math.min(smallest, candidate.byteLength);
      if (candidate.byteLength <= targetBytes) { best = candidate; high = middle - 1; } else low = middle + 1;
    }
    if (!best) throw new Error(`This PDF cannot be made that small. The smallest possible is about ${formatBytes(smallest)}.`);
    return best;
  } finally { void loadingTask.destroy(); }
}

/** Re-encodes the JPEG pictures stored in a PDF. Pages, text and vector drawings stay exactly as they are. */
async function recompressImages(file: File, [dpi, quality]: readonly [number, number]) {
  const { PDFDocument, PDFName, PDFRawStream, PDFArray, PDFDict, PDFNumber } = await import("pdf-lib");
  const document = await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
  const { context } = document; const key = (name: string) => PDFName.of(name);
  const longSide = Math.max(...document.getPages().map((page) => Math.max(page.getWidth(), page.getHeight())));
  const maxPixels = Math.round(longSide / 72 * dpi);
  const objects = context.enumerateIndirectObjects();
  const masks = new Set(objects.map(([, object]) => object instanceof PDFRawStream ? object.dict.get(key("SMask"))?.toString() : undefined));
  for (const [ref, object] of objects) {
    if (!(object instanceof PDFRawStream) || masks.has(ref.toString())) continue;
    const { dict } = object;
    if (dict.get(key("Subtype")) !== key("Image") || dict.get(key("Filter")) !== key("DCTDecode") || dict.has(key("Decode")) || dict.has(key("Mask"))) continue;
    // Only plain RGB and grey pictures: converting CMYK or special colour spaces would shift colours.
    const space = dict.lookup(key("ColorSpace"));
    let channels = space === key("DeviceRGB") ? 3 : space === key("DeviceGray") ? 1 : 0;
    if (space instanceof PDFArray && space.lookup(0) === key("ICCBased")) { const profile = space.lookup(1); const count = profile instanceof PDFRawStream ? profile.dict : profile instanceof PDFDict ? profile : undefined; const n = count?.lookup(key("N")); if (n instanceof PDFNumber && n.asNumber() === 3) channels = 3; }
    if (!channels) continue;
    let bitmap: ImageBitmap;
    try { bitmap = await createImageBitmap(new Blob([new Uint8Array(object.contents)], { type: "image/jpeg" }), { imageOrientation: "none" }); } catch { continue; }
    const scale = Math.min(1, maxPixels / Math.max(bitmap.width, bitmap.height));
    const canvas = window.document.createElement("canvas"); canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const drawing = canvas.getContext("2d"); if (!drawing) throw new Error("Canvas is unavailable in this browser.");
    drawing.imageSmoothingQuality = "high"; drawing.drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close();
    const encoded = new Uint8Array(await (await new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Could not encode a picture.")), "image/jpeg", quality))).arrayBuffer());
    if (encoded.byteLength >= object.contents.byteLength) continue;
    dict.set(key("Width"), PDFNumber.of(canvas.width)); dict.set(key("Height"), PDFNumber.of(canvas.height)); dict.set(key("Length"), PDFNumber.of(encoded.byteLength));
    // The canvas always writes three colour channels.
    if (channels === 1) dict.set(key("ColorSpace"), key("DeviceRGB"));
    context.assign(ref, PDFRawStream.of(dict, encoded));
  }
  return new File([new Uint8Array(await document.save())], file.name, { type: "application/pdf" });
}

async function renderPdfToImages(file: File, quality: number, pagesText: string) { const pdfjs = await import("pdfjs-dist"); pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString(); const loadingTask = pdfjs.getDocument({ data: await file.arrayBuffer() }); const document = await loadingTask.promise; try { const indexes = parsePages(pagesText, document.numPages); const images: Blob[] = []; for (const index of indexes) { const page = await document.getPage(index); const viewport = page.getViewport({ scale: 2 }); const canvas = window.document.createElement("canvas"); canvas.width = Math.floor(viewport.width); canvas.height = Math.floor(viewport.height); const context = canvas.getContext("2d"); if (!context) throw new Error("Canvas rendering is unavailable."); await page.render({ canvas, canvasContext: context, viewport }).promise; images.push(await new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Could not encode page.")), "image/jpeg", quality))); }
  if (images.length === 1) return images[0]; const JSZip = (await import("jszip")).default; const zip = new JSZip(); images.forEach((image, index) => zip.file(`page-${indexes[index]}.jpg`, image)); return zip.generateAsync({ type: "blob", compression: "DEFLATE" }); } finally { void loadingTask.destroy(); } }
function parsePages(value: string, total: number) { const clean = value.trim(); if (!clean || clean === "1-z") return Array.from({ length: total }, (_, index) => index + 1); const pages = new Set<number>(); for (const token of clean.split(",")) { const normalized = token.trim().replace(/z/g, String(total)); if (/^\d+$/.test(normalized)) pages.add(Number(normalized)); else { const match = normalized.match(/^(\d+)-(\d+)$/); if (!match) throw new Error("Use page ranges like 1-3,5."); const start = Number(match[1]), end = Number(match[2]), direction = start <= end ? 1 : -1; for (let page = start; direction > 0 ? page <= end : page >= end; page += direction) pages.add(page); } } const result = [...pages].filter((page) => page >= 1 && page <= total); if (!result.length) throw new Error("The page selection is outside this document."); return result; }

async function toJpegFile(file: File) { if (file.type === "image/jpeg") return file; const image = await createImageBitmap(file); try { const canvas = document.createElement("canvas"); canvas.width = image.width; canvas.height = image.height; const context = canvas.getContext("2d"); if (!context) throw new Error("Canvas conversion is unavailable in this browser."); context.fillStyle = "#ffffff"; context.fillRect(0, 0, canvas.width, canvas.height); context.drawImage(image, 0, 0); const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new Error("The PNG image could not be converted to JPEG.")), "image/jpeg", .94)); return new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg", lastModified: file.lastModified }); } finally { image.close(); } }
