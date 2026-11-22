"use client";
import type { CategoryId } from "@/config/tools";
import { DeveloperTool } from "./developer-tool";
import { ImageTool } from "./image-tool";
import { OcrTool } from "./ocr-tool";
import { PassportPhotoTool } from "./passport-photo-tool";
import { PdfTool } from "./pdf-tool";
import { SignatureTool } from "./signature-tool";
import { TextTool } from "./text-tool";
import { WordToPdfTool } from "./word-to-pdf-tool";

export function ToolWorkbench({ category, slug }: { category: CategoryId; slug: string }) { if (category === "text") return <TextTool slug={slug} />; if (category === "developer") return <DeveloperTool slug={slug} />; if (slug === "passport-photo") return <PassportPhotoTool />; if (slug === "signature-resizer") return <SignatureTool />; if (slug === "image-to-text") return <OcrTool />; if (category === "image") return <ImageTool slug={slug} />; if (slug === "word-to-pdf") return <WordToPdfTool />; return <PdfTool slug={slug} />; }
