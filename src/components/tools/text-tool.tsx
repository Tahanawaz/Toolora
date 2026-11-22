"use client";
import { useMemo, useState } from "react";
import { OutputPanel, ProcessButton } from "./workspace-ui";

const smallWords = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "nor", "of", "on", "or", "per", "the", "to", "via"]);
function titleCase(text: string) { return text.replace(/\S+/g, (word, index) => { const clean = word.toLowerCase(); return index > 0 && smallWords.has(clean) ? clean : clean.charAt(0).toUpperCase() + clean.slice(1); }); }

export function TextTool({ slug }: { slug: string }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const stats = useMemo(() => { const trimmed = input.trim(); const words = trimmed ? trimmed.split(/\s+/u).length : 0; return { words, chars: input.length, noSpaces: input.replace(/\s/g, "").length, lines: input ? input.split(/\r?\n/).length : 0, minutes: Math.max(0, Math.ceil(words / 225)), seconds: Math.round(words / 225 * 60) }; }, [input]);
  function process() {
    switch (slug) {
      case "word-counter": setOutput(`Words: ${stats.words}\nCharacters: ${stats.chars}\nCharacters without spaces: ${stats.noSpaces}\nLines: ${stats.lines}\nEstimated reading time: ${stats.minutes} min`); break;
      case "character-counter": setOutput(`Characters: ${stats.chars}\nWithout spaces: ${stats.noSpaces}\nWords: ${stats.words}\nLines: ${stats.lines}`); break;
      case "uppercase-converter": setOutput(input.toLocaleUpperCase()); break;
      case "lowercase-converter": setOutput(input.toLocaleLowerCase()); break;
      case "title-case-converter": setOutput(input.split(/\r?\n/).map(titleCase).join("\n")); break;
      case "remove-extra-spaces": setOutput(input.split(/\r?\n/).map((line) => line.trim().replace(/[\t ]+/g, " ")).filter((line, index, lines) => line || (index > 0 && lines[index - 1])).join("\n")); break;
      case "remove-duplicate-lines": { const seen = new Set<string>(); setOutput(input.split(/\r?\n/).filter((line) => { if (seen.has(line)) return false; seen.add(line); return true; }).join("\n")); break; }
      case "text-reverser": setOutput(Array.from(input).reverse().join("")); break;
      case "text-sorter": setOutput(input.split(/\r?\n/).sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })).join("\n")); break;
      case "reading-time-calculator": setOutput(`Words: ${stats.words}\nReading time (225 wpm): ${Math.floor(stats.seconds / 60)} min ${stats.seconds % 60} sec\nSpeaking time (130 wpm): ${Math.floor(Math.round(stats.words / 130 * 60) / 60)} min ${Math.round(stats.words / 130 * 60) % 60} sec`); break;
    }
  }
  return <div className="space-y-6"><label className="block"><span className="mb-2 block text-sm font-semibold">Your text</span><textarea value={input} onChange={(event) => setInput(event.target.value)} rows={11} maxLength={100000} placeholder="Paste or type text here…" className="w-full resize-y rounded-2xl border border-border bg-background p-4 leading-7 outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10" /></label><div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/35 px-4 py-3 text-sm text-muted-foreground"><span><strong className="text-foreground">{stats.words}</strong> words · <strong className="text-foreground">{stats.chars}</strong> characters · <strong className="text-foreground">{stats.lines}</strong> lines</span><ProcessButton onClick={process} disabled={!input}>Process text</ProcessButton></div>{output && <OutputPanel output={output} filename={`${slug}-result.txt`} title={resultTitle(slug)} meta={`${output.length.toLocaleString()} characters in result`} onReset={() => { setInput(""); setOutput(""); }} />}</div>;
}

function resultTitle(slug: string) { if (["word-counter", "character-counter", "reading-time-calculator"].includes(slug)) return "Text analysis complete"; if (slug === "remove-duplicate-lines") return "Duplicate lines removed"; if (slug === "remove-extra-spaces") return "Spacing cleaned"; if (slug === "text-sorter") return "Sorted text"; return "Converted text"; }
