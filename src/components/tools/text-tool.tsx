"use client";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { OutputPanel, ProcessButton } from "./workspace-ui";

const smallWords = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "nor", "of", "on", "or", "per", "the", "to", "via"]);
function titleCase(text: string) { return text.replace(/\S+/g, (word, index) => { const clean = word.toLowerCase(); return index > 0 && smallWords.has(clean) ? clean : clean.charAt(0).toUpperCase() + clean.slice(1); }); }

export function TextTool({ slug }: { slug: string }) {
  const t = useTranslations();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const stats = useMemo(() => { const trimmed = input.trim(); const words = trimmed ? trimmed.split(/\s+/u).length : 0; return { words, chars: input.length, noSpaces: input.replace(/\s/g, "").length, lines: input ? input.split(/\r?\n/).length : 0, minutes: Math.max(0, Math.ceil(words / 225)), seconds: Math.round(words / 225 * 60) }; }, [input]);
  function process() {
    switch (slug) {
      case "word-counter": setOutput(t("text.wordCounter", { words: stats.words, chars: stats.chars, noSpaces: stats.noSpaces, lines: stats.lines, minutes: stats.minutes })); break;
      case "character-counter": setOutput(t("text.characterCounter", { chars: stats.chars, noSpaces: stats.noSpaces, words: stats.words, lines: stats.lines })); break;
      case "uppercase-converter": setOutput(input.toLocaleUpperCase()); break;
      case "lowercase-converter": setOutput(input.toLocaleLowerCase()); break;
      case "title-case-converter": setOutput(input.split(/\r?\n/).map(titleCase).join("\n")); break;
      case "remove-extra-spaces": setOutput(input.split(/\r?\n/).map((line) => line.trim().replace(/[\t ]+/g, " ")).filter((line, index, lines) => line || (index > 0 && lines[index - 1])).join("\n")); break;
      case "remove-duplicate-lines": { const seen = new Set<string>(); setOutput(input.split(/\r?\n/).filter((line) => { if (seen.has(line)) return false; seen.add(line); return true; }).join("\n")); break; }
      case "text-reverser": setOutput(Array.from(input).reverse().join("")); break;
      case "text-sorter": setOutput(input.split(/\r?\n/).sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })).join("\n")); break;
      case "reading-time-calculator": setOutput(t("text.readingTime", { words: stats.words, readMin: Math.floor(stats.seconds / 60), readSec: stats.seconds % 60, speakMin: Math.floor(Math.round(stats.words / 130 * 60) / 60), speakSec: Math.round(stats.words / 130 * 60) % 60 })); break;
    }
  }
  return <div className="space-y-6"><label className="block"><span className="mb-2 block text-sm font-semibold">{t("text.label")}</span><textarea value={input} onChange={(event) => setInput(event.target.value)} rows={11} maxLength={100000} placeholder={t("text.placeholder")} className="w-full resize-y rounded-2xl border border-border bg-background p-4 leading-7 outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10" /></label><div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/35 px-4 py-3 text-sm text-muted-foreground"><span>{t.rich("text.stats", { words: stats.words, chars: stats.chars, lines: stats.lines, b: (chunks) => <strong className="text-foreground">{chunks}</strong> })}</span><ProcessButton onClick={process} disabled={!input}>{t("text.process")}</ProcessButton></div>{output && <OutputPanel output={output} filename={`${slug}-result.txt`} title={t(resultTitle(slug))} meta={t("text.meta", { count: output.length.toLocaleString() })} onReset={() => { setInput(""); setOutput(""); }} />}</div>;
}

function resultTitle(slug: string) { if (["word-counter", "character-counter", "reading-time-calculator"].includes(slug)) return "text.titleAnalysis"; if (slug === "remove-duplicate-lines") return "text.titleDuplicates"; if (slug === "remove-extra-spaces") return "text.titleSpacing"; if (slug === "text-sorter") return "text.titleSorted"; return "text.titleConverted"; }
