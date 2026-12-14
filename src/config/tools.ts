export const categoryOrder = ["pdf", "image", "text", "developer"] as const;
export type CategoryId = (typeof categoryOrder)[number];
// Names and descriptions are translated: see locales/*.json and src/i18n/catalog.ts.
export type Tool = { slug: string; icon: string; popular?: boolean };
export type ToolCategory = { id: CategoryId; path: string; accent: string; icon: string; tools: Tool[] };

export const categories: ToolCategory[] = [
  { id: "pdf", path: "/pdf-tools", accent: "blue", icon: "FileText", tools: [
    { slug: "merge-pdf", icon: "Files", popular: true },
    { slug: "split-pdf", icon: "Split", popular: true },
    { slug: "compress-pdf", icon: "Minimize2", popular: true },
    { slug: "jpg-to-pdf", icon: "Images" },
    { slug: "word-to-pdf", icon: "FileType2", popular: true },
    { slug: "pdf-to-jpg", icon: "ImageDown" },
    { slug: "rotate-pdf", icon: "RotateCw" },
    { slug: "organize-pdf", icon: "LayoutGrid" },
    { slug: "watermark-pdf", icon: "Stamp" },
    { slug: "protect-pdf", icon: "LockKeyhole" },
    { slug: "unlock-pdf", icon: "LockOpen" },
  ]},
  { id: "image", path: "/image-tools", accent: "violet", icon: "ImageIcon", tools: [
    { slug: "image-compressor", icon: "Minimize2", popular: true },
    { slug: "image-size-reducer", icon: "FileDown", popular: true },
    { slug: "compress-image-to-20kb", icon: "FileDown" },
    { slug: "compress-image-to-50kb", icon: "FileDown" },
    { slug: "compress-image-to-100kb", icon: "FileDown" },
    { slug: "background-remover", icon: "ScanLine", popular: true },
    { slug: "image-resizer", icon: "Scaling" },
    { slug: "jpg-to-png", icon: "RefreshCw" },
    { slug: "png-to-jpg", icon: "RefreshCw" },
    { slug: "webp-to-jpg", icon: "RefreshCw" },
    { slug: "image-cropper", icon: "Crop" },
    { slug: "image-rotator", icon: "RotateCw" },
    { slug: "image-to-webp", icon: "FileImage" },
    { slug: "image-watermark", icon: "Stamp" },
    { slug: "passport-photo", icon: "SquareUser" },
    { slug: "signature-resizer", icon: "Signature" },
    { slug: "image-to-text", icon: "ScanText" },
  ]},
  { id: "text", path: "/text-tools", accent: "cyan", icon: "Type", tools: [
    { slug: "word-counter", icon: "ListOrdered", popular: true },
    { slug: "character-counter", icon: "TextCursorInput" },
    { slug: "uppercase-converter", icon: "CaseUpper" },
    { slug: "lowercase-converter", icon: "CaseLower" },
    { slug: "title-case-converter", icon: "Heading" },
    { slug: "remove-extra-spaces", icon: "BetweenHorizontalEnd" },
    { slug: "remove-duplicate-lines", icon: "ListX" },
    { slug: "text-reverser", icon: "IterationCcw" },
    { slug: "text-sorter", icon: "ArrowDownAZ" },
    { slug: "reading-time-calculator", icon: "Clock3" },
  ]},
  { id: "developer", path: "/developer-tools", accent: "emerald", icon: "Code2", tools: [
    { slug: "json-formatter", icon: "Braces", popular: true },
    { slug: "json-validator", icon: "BadgeCheck" },
    { slug: "base64-encoder", icon: "Binary" },
    { slug: "base64-decoder", icon: "Binary" },
    { slug: "url-encoder", icon: "Link2" },
    { slug: "url-decoder", icon: "Unlink2" },
    { slug: "uuid-generator", icon: "Fingerprint" },
    { slug: "timestamp-converter", icon: "ClockArrowUp" },
    { slug: "regex-tester", icon: "Regex" },
    { slug: "color-converter", icon: "Palette" },
  ]},
];

export const allTools = categories.flatMap((category) => category.tools.map((tool) => ({ ...tool, category })));
export function getCategoryByPath(path: string) { return categories.find((category) => category.path === `/${path}`); }
export function getTool(categoryPath: string, slug: string) { const category = getCategoryByPath(categoryPath); const tool = category?.tools.find((item) => item.slug === slug); return category && tool ? { category, tool } : undefined; }

