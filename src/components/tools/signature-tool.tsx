"use client";
import { Download, PenLine, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { downloadBlob, formatBytes } from "@/lib/download";
import { acceptsImage, canvasToBlob, encodeToTargetSize } from "@/lib/image";
import { ErrorNotice, ReadyBadge } from "./workspace-ui";

const presets = [
  { id: "140x60", label: "140 × 60 px", width: 140, height: 60 },
  { id: "300x80", label: "300 × 80 px", width: 300, height: 80 },
  { id: "300x100", label: "300 × 100 px", width: 300, height: 100 },
  { id: "600x200", label: "600 × 200 px", width: 600, height: 200 },
  { id: "custom", label: "Custom size (px)", width: 300, height: 100 },
];
const inkColors: Record<string, [number, number, number] | null> = { original: null, black: [17, 17, 17], blue: [18, 48, 160] };
type Options = { width: number; height: number; cleanup: boolean; threshold: number; ink: string; trim: boolean; transparent: boolean };

function renderSignature(image: ImageBitmap, options: Options) {
  const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
  const work = document.createElement("canvas"); work.width = Math.max(1, Math.round(image.width * scale)); work.height = Math.max(1, Math.round(image.height * scale));
  const workContext = work.getContext("2d", { willReadFrequently: true }); if (!workContext) throw new Error("Canvas is unavailable in this browser.");
  workContext.fillStyle = "#ffffff"; workContext.fillRect(0, 0, work.width, work.height); workContext.drawImage(image, 0, 0, work.width, work.height);
  const pixels = workContext.getImageData(0, 0, work.width, work.height); const data = pixels.data; const color = inkColors[options.ink];
  let minX = work.width, minY = work.height, maxX = -1, maxY = -1;
  for (let index = 0, pixel = 0; index < data.length; index += 4, pixel++) {
    const luminance = .299 * data[index] + .587 * data[index + 1] + .114 * data[index + 2];
    const ink = luminance < options.threshold;
    if (ink) { const x = pixel % work.width, y = (pixel / work.width) | 0; if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
    if (!options.cleanup) continue;
    const strength = ink ? Math.min(1, (options.threshold - luminance) / (options.threshold * .45)) : 0;
    if (color) { data[index] = color[0]; data[index + 1] = color[1]; data[index + 2] = color[2]; }
    data[index + 3] = Math.round(strength * 255);
  }
  if (options.cleanup) workContext.putImageData(pixels, 0, 0);
  let sx = 0, sy = 0, sw = work.width, sh = work.height;
  if (options.trim && maxX >= minX && maxY >= minY) { const pad = Math.round(Math.max(maxX - minX, maxY - minY) * .04) + 2; sx = Math.max(0, minX - pad); sy = Math.max(0, minY - pad); sw = Math.min(work.width, maxX + pad + 1) - sx; sh = Math.min(work.height, maxY + pad + 1) - sy; }
  const output = document.createElement("canvas"); output.width = options.width; output.height = options.height;
  const context = output.getContext("2d"); if (!context) throw new Error("Canvas is unavailable in this browser.");
  if (!options.transparent) { context.fillStyle = "#ffffff"; context.fillRect(0, 0, output.width, output.height); }
  const fit = Math.min(output.width * .94 / sw, output.height * .9 / sh); const drawWidth = sw * fit, drawHeight = sh * fit;
  context.imageSmoothingQuality = "high"; context.drawImage(work, sx, sy, sw, sh, (output.width - drawWidth) / 2, (output.height - drawHeight) / 2, drawWidth, drawHeight);
  return output;
}

export function SignatureTool() {
  const previewRef = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File>(); const [image, setImage] = useState<ImageBitmap>(); const [error, setError] = useState(""); const [loading, setLoading] = useState(false); const [ready, setReady] = useState<{ name: string; size: number; details: string }>();
  const [presetId, setPresetId] = useState("300x100"); const [customWidth, setCustomWidth] = useState(300); const [customHeight, setCustomHeight] = useState(100); const [cleanup, setCleanup] = useState(true); const [threshold, setThreshold] = useState(170); const [ink, setInk] = useState("original"); const [trim, setTrim] = useState(true); const [format, setFormat] = useState<"jpg" | "png">("jpg"); const [maxKb, setMaxKb] = useState(20);
  const preset = presets.find((item) => item.id === presetId) ?? presets[0];
  const width = presetId === "custom" ? customWidth : preset.width, height = presetId === "custom" ? customHeight : preset.height;
  const validSize = width >= 20 && width <= 3000 && height >= 10 && height <= 3000;
  const transparent = format === "png" && cleanup;

  useEffect(() => () => image?.close(), [image]);
  useEffect(() => {
    const canvas = previewRef.current; if (!canvas || !image || !validSize) return;
    const output = renderSignature(image, { width, height, cleanup, threshold, ink, trim, transparent });
    canvas.width = output.width; canvas.height = output.height; canvas.getContext("2d")?.drawImage(output, 0, 0);
  }, [image, width, height, cleanup, threshold, ink, trim, transparent, validSize]);

  async function select(selected?: File) {
    setError(""); setReady(undefined); if (!selected) return;
    if (!acceptsImage(selected)) return setError("Choose a JPG, PNG, or WebP image of your signature.");
    if (selected.size > 25 * 1024 * 1024) return setError("The maximum supported image size is 25 MB.");
    try { const bitmap = await createImageBitmap(selected); setFile(selected); setImage(bitmap); }
    catch { setError("This image could not be decoded by your browser."); }
  }
  function changed() { setReady(undefined); }
  async function download() {
    if (!image || !validSize) return; setLoading(true); setError("");
    try {
      const output = renderSignature(image, { width, height, cleanup, threshold, ink, trim, transparent });
      let blob: Blob, details = `${width} × ${height}px · ${format.toUpperCase()}`;
      if (format === "png") blob = await canvasToBlob(output, "image/png", 1);
      else if (maxKb > 0) { const optimized = await encodeToTargetSize(output, maxKb * 1024); blob = optimized.blob; if (optimized.width !== width) details = `${optimized.width} × ${optimized.height}px (reduced to fit ${maxKb} KB) · JPG`; }
      else blob = await canvasToBlob(output, "image/jpeg", .95);
      const name = `signature-${width}x${height}-toolaura.${format}`; downloadBlob(blob, name); setReady({ name, size: blob.size, details });
    } catch (caught) { setError(caught instanceof Error ? caught.message : "The signature could not be created."); } finally { setLoading(false); }
  }
  function clear() { setFile(undefined); setImage(undefined); setReady(undefined); setError(""); }

  return <div className="space-y-6"><ErrorNotice message={error} />
    <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">Sign on plain white paper with a dark pen, then take a straight, well-lit photo. Check the exact pixel size and file-size limit required by your form.</div>
    <label className="group grid min-h-40 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-border bg-background p-6 text-center transition hover:border-primary/50 hover:bg-muted/40"><input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => { void select(event.target.files?.[0]); event.target.value = ""; }} /><span><PenLine className="mx-auto size-8 text-primary transition-transform group-hover:scale-110" /><strong className="mt-3 block">Choose a signature photo or scan</strong><span className="mt-1 block text-sm text-muted-foreground">JPG, PNG, or WebP · maximum 25 MB · processed locally</span></span></label>
    {file && image && <>
      <div className="space-y-2"><div className="grid place-items-center overflow-auto rounded-2xl border border-border bg-[linear-gradient(45deg,var(--muted)_25%,transparent_25%),linear-gradient(-45deg,var(--muted)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,var(--muted)_75%),linear-gradient(-45deg,transparent_75%,var(--muted)_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] p-6"><canvas ref={previewRef} className="h-auto max-w-full border border-dashed border-slate-300 shadow-sm" aria-label="Signature preview" /></div><p className="text-center text-xs text-muted-foreground">Actual output size: {width} × {height}px</p></div>
      <div className="grid gap-4 rounded-2xl border border-border bg-muted/35 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Output size</span><select value={presetId} onChange={(event) => { setPresetId(event.target.value); changed(); }} className="h-11 w-full rounded-xl border border-border bg-surface px-3">{presets.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        {presetId === "custom" && <><PxField label="Width (px)" value={customWidth} onChange={(value) => { setCustomWidth(value); changed(); }} /><PxField label="Height (px)" value={customHeight} onChange={(value) => { setCustomHeight(value); changed(); }} />{!validSize && <p className="text-sm text-red-600 sm:col-span-2 lg:col-span-4 dark:text-red-400">Width must be 20–3000 px and height 10–3000 px.</p>}</>}
        <label><span className="mb-2 block text-sm font-semibold">Format</span><select value={format} onChange={(event) => { setFormat(event.target.value as "jpg" | "png"); changed(); }} className="h-11 w-full rounded-xl border border-border bg-surface px-3"><option value="jpg">JPG (white background)</option><option value="png">PNG (transparent background)</option></select></label>
        {format === "jpg" && <label><span className="mb-2 block text-sm font-semibold">Maximum file size (KB)</span><input type="number" min="0" max="5000" value={maxKb || ""} placeholder="No limit" onChange={(event) => { setMaxKb(Math.max(0, Number(event.target.value) || 0)); changed(); }} className="h-11 w-full rounded-xl border border-border bg-surface px-3" /></label>}
        <label><span className="mb-2 block text-sm font-semibold">Ink color</span><select value={ink} disabled={!cleanup} onChange={(event) => { setInk(event.target.value); changed(); }} className="h-11 w-full rounded-xl border border-border bg-surface px-3 disabled:opacity-50"><option value="original">Keep original</option><option value="black">Black</option><option value="blue">Blue</option></select></label>
        <label className="sm:col-span-2"><span className="mb-2 flex justify-between text-sm font-semibold"><span>Background cleanup strength</span><span>{threshold}</span></span><input type="range" min="90" max="235" value={threshold} onChange={(event) => { setThreshold(Number(event.target.value)); changed(); }} className="w-full accent-indigo-600" /><span className="mt-1 block text-xs text-muted-foreground">Increase if paper shadows remain; decrease if thin strokes disappear.</span></label>
        <div className="flex flex-wrap items-end gap-4 pb-1 text-sm font-semibold sm:col-span-2"><label className="flex items-center gap-2"><input type="checkbox" checked={cleanup} onChange={(event) => { setCleanup(event.target.checked); changed(); }} className="size-4 accent-indigo-600" />Clean paper background</label><label className="flex items-center gap-2"><input type="checkbox" checked={trim} onChange={(event) => { setTrim(event.target.checked); changed(); }} className="size-4 accent-indigo-600" />Trim empty space</label></div>
      </div>
      <div className="flex flex-wrap gap-3"><Button onClick={download} disabled={loading || !validSize}><Download size={17} />Download signature</Button><Button variant="ghost" onClick={clear}><RotateCcw size={17} />Clear</Button></div>
      {ready && <ReadyBadge title="Signature downloaded" details={<><span className="font-semibold">{ready.name}</span> · {formatBytes(ready.size)} · {ready.details}</>} />}
    </>}
  </div>;
}

function PxField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) { return <label><span className="mb-2 block text-sm font-semibold">{label}</span><input type="number" min="10" max="3000" value={value} onChange={(event) => onChange(Number(event.target.value))} className="h-11 w-full rounded-xl border border-border bg-surface px-3" /></label>; }
