"use client";
import { Download, ImagePlus, Printer, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { downloadBlob, formatBytes } from "@/lib/download";
import { acceptsImage, canvasToBlob, encodeToTargetSize } from "@/lib/image";
import { ErrorNotice, ReadyBadge } from "./workspace-ui";

const DPI = 300;
const presets = [
  { id: "35x45", label: "35 × 45 mm — UK, EU and many other countries", width: 35, height: 45 },
  { id: "51x51", label: "2 × 2 in (51 × 51 mm) — US and US-style visas", width: 51, height: 51 },
  { id: "33x48", label: "33 × 48 mm — China", width: 33, height: 48 },
  { id: "50x70", label: "50 × 70 mm — Canada", width: 50, height: 70 },
  { id: "custom", label: "Custom size (mm)", width: 35, height: 45 },
];
const mmToPx = (mm: number) => Math.round(mm / 25.4 * DPI);

function renderPhoto(image: ImageBitmap, width: number, height: number, zoom: number, posX: number, posY: number) {
  const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
  const context = canvas.getContext("2d"); if (!context) throw new Error("Canvas is unavailable in this browser.");
  context.fillStyle = "#ffffff"; context.fillRect(0, 0, width, height);
  const aspect = width / height; let cropWidth = image.width, cropHeight = cropWidth / aspect;
  if (cropHeight > image.height) { cropHeight = image.height; cropWidth = cropHeight * aspect; }
  cropWidth /= zoom; cropHeight /= zoom;
  const sx = (image.width - cropWidth) * posX / 100, sy = (image.height - cropHeight) * posY / 100;
  context.imageSmoothingQuality = "high"; context.drawImage(image, sx, sy, cropWidth, cropHeight, 0, 0, width, height);
  return canvas;
}

function renderSheet(photo: HTMLCanvasElement) {
  const gap = 36, long = 6 * DPI, short = 4 * DPI;
  const fit = (w: number, h: number) => ({ cols: Math.max(0, Math.floor((w - gap) / (photo.width + gap))), rows: Math.max(0, Math.floor((h - gap) / (photo.height + gap))) });
  const portrait = fit(short, long), landscape = fit(long, short);
  const usePortrait = portrait.cols * portrait.rows >= landscape.cols * landscape.rows;
  const { cols, rows } = usePortrait ? portrait : landscape; if (!cols || !rows) throw new Error("This photo size is too large for a 4 × 6 inch sheet.");
  const canvas = document.createElement("canvas"); canvas.width = usePortrait ? short : long; canvas.height = usePortrait ? long : short;
  const context = canvas.getContext("2d"); if (!context) throw new Error("Canvas is unavailable in this browser.");
  context.fillStyle = "#ffffff"; context.fillRect(0, 0, canvas.width, canvas.height);
  const offsetX = (canvas.width - cols * photo.width - (cols - 1) * gap) / 2, offsetY = (canvas.height - rows * photo.height - (rows - 1) * gap) / 2;
  context.strokeStyle = "#c8ccd4"; context.lineWidth = 2;
  for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) { const x = offsetX + col * (photo.width + gap), y = offsetY + row * (photo.height + gap); context.drawImage(photo, x, y); context.strokeRect(x - 1, y - 1, photo.width + 2, photo.height + 2); }
  return { canvas, copies: cols * rows };
}

export function PassportPhotoTool() {
  const previewRef = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File>(); const [image, setImage] = useState<ImageBitmap>(); const [error, setError] = useState(""); const [loading, setLoading] = useState(false); const [ready, setReady] = useState<{ name: string; size: number; details: string }>();
  const [presetId, setPresetId] = useState("35x45"); const [customWidth, setCustomWidth] = useState(35); const [customHeight, setCustomHeight] = useState(45); const [zoom, setZoom] = useState(100); const [posX, setPosX] = useState(50); const [posY, setPosY] = useState(30); const [guide, setGuide] = useState(true); const [maxKb, setMaxKb] = useState(0);
  const preset = presets.find((item) => item.id === presetId) ?? presets[0];
  const widthMm = presetId === "custom" ? customWidth : preset.width, heightMm = presetId === "custom" ? customHeight : preset.height;
  const widthPx = mmToPx(widthMm), heightPx = mmToPx(heightMm);
  const validSize = widthMm >= 10 && widthMm <= 100 && heightMm >= 10 && heightMm <= 100;

  useEffect(() => () => image?.close(), [image]);
  useEffect(() => {
    const canvas = previewRef.current; if (!canvas || !image || !validSize) return;
    const photo = renderPhoto(image, widthPx, heightPx, zoom / 100, posX, posY);
    canvas.width = widthPx; canvas.height = heightPx; const context = canvas.getContext("2d"); if (!context) return;
    context.drawImage(photo, 0, 0);
    if (guide) { context.save(); context.setLineDash([widthPx / 40, widthPx / 60]); context.lineWidth = Math.max(2, widthPx / 200); context.strokeStyle = "rgba(79,70,229,.85)"; context.beginPath(); context.ellipse(widthPx / 2, heightPx * .44, widthPx * .3, heightPx * .33, 0, 0, Math.PI * 2); context.stroke(); context.restore(); }
  }, [image, widthPx, heightPx, zoom, posX, posY, guide, validSize]);

  async function select(selected?: File) {
    setError(""); setReady(undefined); if (!selected) return;
    if (!acceptsImage(selected)) return setError("Choose a JPG, PNG, or WebP photo.");
    if (selected.size > 25 * 1024 * 1024) return setError("The maximum supported photo size is 25 MB.");
    try { const bitmap = await createImageBitmap(selected); setFile(selected); setImage(bitmap); setZoom(100); setPosX(50); setPosY(30); }
    catch { setError("This photo could not be decoded by your browser."); }
  }
  function changed() { setReady(undefined); }
  async function downloadPhoto() {
    if (!image || !validSize) return; setLoading(true); setError("");
    try {
      const photo = renderPhoto(image, widthPx, heightPx, zoom / 100, posX, posY);
      let blob: Blob, details = `${widthMm} × ${heightMm} mm · ${widthPx} × ${heightPx}px at ${DPI} DPI`;
      if (maxKb > 0) { const optimized = await encodeToTargetSize(photo, maxKb * 1024); blob = optimized.blob; if (optimized.width !== widthPx) details = `${optimized.width} × ${optimized.height}px (reduced to fit ${maxKb} KB)`; }
      else blob = await canvasToBlob(photo, "image/jpeg", .95);
      const name = `passport-photo-${widthMm}x${heightMm}mm-toolaura.jpg`; downloadBlob(blob, name); setReady({ name, size: blob.size, details });
    } catch (caught) { setError(caught instanceof Error ? caught.message : "The photo could not be created."); } finally { setLoading(false); }
  }
  async function downloadSheet() {
    if (!image || !validSize) return; setLoading(true); setError("");
    try {
      const { canvas, copies } = renderSheet(renderPhoto(image, widthPx, heightPx, zoom / 100, posX, posY));
      const blob = await canvasToBlob(canvas, "image/jpeg", .95); const name = `passport-photo-sheet-4x6-toolaura.jpg`;
      downloadBlob(blob, name); setReady({ name, size: blob.size, details: `${copies} copies on a 4 × 6 inch sheet at ${DPI} DPI — print at 100% scale` });
    } catch (caught) { setError(caught instanceof Error ? caught.message : "The print sheet could not be created."); } finally { setLoading(false); }
  }
  function clear() { setFile(undefined); setImage(undefined); setReady(undefined); setError(""); }

  return <div className="space-y-6"><ErrorNotice message={error} />
    <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">Use a front-facing photo against a plain, light background. Requirements differ between countries and offices, so always check the official size, head-height, and background rules before printing or uploading.</div>
    <label className="group grid min-h-40 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-border bg-background p-6 text-center transition hover:border-primary/50 hover:bg-muted/40"><input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => { void select(event.target.files?.[0]); event.target.value = ""; }} /><span><ImagePlus className="mx-auto size-8 text-primary transition-transform group-hover:scale-110" /><strong className="mt-3 block">Choose a photo</strong><span className="mt-1 block text-sm text-muted-foreground">JPG, PNG, or WebP · maximum 25 MB · processed locally</span></span></label>
    {file && image && <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,18rem)_1fr]">
        <div className="space-y-2"><div className="grid place-items-center rounded-2xl border border-border bg-muted/40 p-4"><canvas ref={previewRef} className="h-auto w-full max-w-60 rounded-md bg-white shadow-md" aria-label="Passport photo preview" /></div><p className="text-center text-xs text-muted-foreground">{widthPx} × {heightPx}px · {widthMm} × {heightMm} mm{guide ? " · keep the face inside the guide" : ""}</p></div>
        <div className="grid content-start gap-4 rounded-2xl border border-border bg-muted/35 p-5 sm:grid-cols-2">
          <label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Photo size</span><select value={presetId} onChange={(event) => { setPresetId(event.target.value); changed(); }} className="h-11 w-full rounded-xl border border-border bg-surface px-3">{presets.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
          {presetId === "custom" && <><MmField label="Width (mm)" value={customWidth} onChange={(value) => { setCustomWidth(value); changed(); }} /><MmField label="Height (mm)" value={customHeight} onChange={(value) => { setCustomHeight(value); changed(); }} />{!validSize && <p className="text-sm text-red-600 sm:col-span-2 dark:text-red-400">Width and height must be between 10 and 100 mm.</p>}</>}
          <Range label="Zoom" value={zoom} min={100} max={300} suffix="%" onChange={(value) => { setZoom(value); changed(); }} />
          <Range label="Horizontal position" value={posX} min={0} max={100} suffix="%" onChange={(value) => { setPosX(value); changed(); }} />
          <Range label="Vertical position" value={posY} min={0} max={100} suffix="%" onChange={(value) => { setPosY(value); changed(); }} />
          <label><span className="mb-2 block text-sm font-semibold">Maximum file size (KB)</span><input type="number" min="0" max="5000" value={maxKb || ""} placeholder="No limit" onChange={(event) => { setMaxKb(Math.max(0, Number(event.target.value) || 0)); changed(); }} className="h-11 w-full rounded-xl border border-border bg-surface px-3" /><span className="mt-1 block text-xs text-muted-foreground">For online forms, e.g. 50 or 100</span></label>
          <label className="flex items-center gap-2 text-sm font-semibold sm:col-span-2"><input type="checkbox" checked={guide} onChange={(event) => setGuide(event.target.checked)} className="size-4 accent-indigo-600" />Show face guide (preview only)</label>
        </div>
      </div>
      <div className="flex flex-wrap gap-3"><Button onClick={downloadPhoto} disabled={loading || !validSize}><Download size={17} />Download photo</Button><Button variant="secondary" onClick={downloadSheet} disabled={loading || !validSize}><Printer size={17} />Download 4 × 6 print sheet</Button><Button variant="ghost" onClick={clear}><RotateCcw size={17} />Clear</Button></div>
      {ready && <ReadyBadge title="Downloaded" details={<><span className="font-semibold">{ready.name}</span> · {formatBytes(ready.size)} · {ready.details}</>} />}
    </>}
  </div>;
}

function Range({ label, value, min, max, suffix, onChange }: { label: string; value: number; min: number; max: number; suffix: string; onChange: (value: number) => void }) { return <label><span className="mb-2 flex justify-between text-sm font-semibold"><span>{label}</span><span>{value}{suffix}</span></span><input type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} className="w-full accent-indigo-600" /></label>; }
function MmField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) { return <label><span className="mb-2 block text-sm font-semibold">{label}</span><input type="number" min="10" max="100" value={value} onChange={(event) => onChange(Number(event.target.value))} className="h-11 w-full rounded-xl border border-border bg-surface px-3" /></label>; }
