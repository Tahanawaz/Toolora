"use client";
import type { CategoryId } from "@/config/tools";
import { DeveloperTool } from "./developer-tool";
import { ImageTool } from "./image-tool";
import { PdfTool } from "./pdf-tool";
import { TextTool } from "./text-tool";
import { WordToPdfTool } from "./word-to-pdf-tool";

export function ToolWorkbench({ category, slug }: { category: CategoryId; slug: string }) { if (category === "text") return <TextTool slug={slug} />; if (category === "developer") return <DeveloperTool slug={slug} />; if (category === "image") return <ImageTool slug={slug} />; if (slug === "word-to-pdf") return <WordToPdfTool />; return <PdfTool slug={slug} />; }
