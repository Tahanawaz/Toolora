export const categoryOrder = ["pdf", "image", "text", "developer"] as const;
export type CategoryId = (typeof categoryOrder)[number];
export type Tool = { name: string; slug: string; description: string; icon: string; popular?: boolean };
export type ToolCategory = { id: CategoryId; name: string; shortName: string; path: string; description: string; accent: string; icon: string; tools: Tool[] };

export const categories: ToolCategory[] = [
  { id: "pdf", name: "PDF Tools", shortName: "PDF", path: "/pdf-tools", description: "Merge, split, convert, and refine PDF files securely.", accent: "blue", icon: "FileText", tools: [
    { name: "Merge PDF", slug: "merge-pdf", description: "Combine multiple PDFs in the order you choose.", icon: "Files", popular: true },
    { name: "Split PDF", slug: "split-pdf", description: "Extract a page or custom range from a PDF.", icon: "Split", popular: true },
    { name: "Compress PDF", slug: "compress-pdf", description: "Reduce supported PDF file sizes without false promises.", icon: "Minimize2", popular: true },
    { name: "JPG to PDF", slug: "jpg-to-pdf", description: "Turn ordered JPG or PNG images into a PDF.", icon: "Images" },
    { name: "Word to PDF", slug: "word-to-pdf", description: "Convert DOCX or text documents into a downloadable PDF.", icon: "FileType2", popular: true },
    { name: "PDF to JPG", slug: "pdf-to-jpg", description: "Render selected PDF pages as quality JPG images.", icon: "ImageDown" },
    { name: "Rotate PDF", slug: "rotate-pdf", description: "Rotate selected pages and save a corrected PDF.", icon: "RotateCw" },
    { name: "Organize PDF", slug: "organize-pdf", description: "Reorder or remove pages by entering a new page order.", icon: "LayoutGrid" },
    { name: "Watermark PDF", slug: "watermark-pdf", description: "Add a configurable text watermark to PDF pages.", icon: "Stamp" },
    { name: "Protect PDF", slug: "protect-pdf", description: "Encrypt a PDF with a password when supported.", icon: "LockKeyhole" },
    { name: "Unlock PDF", slug: "unlock-pdf", description: "Remove supported protection from an authorized PDF.", icon: "LockOpen" },
  ]},
  { id: "image", name: "Image Tools", shortName: "Images", path: "/image-tools", description: "Resize, compress, convert, crop, and polish images locally.", accent: "violet", icon: "ImageIcon", tools: [
    { name: "Image Compressor", slug: "image-compressor", description: "Reduce image size with a clear quality control.", icon: "Minimize2", popular: true },
    { name: "Image Size Reducer", slug: "image-size-reducer", description: "Decrease image file size and compare the saved space.", icon: "FileDown", popular: true },
    { name: "Compress Image to 20KB", slug: "compress-image-to-20kb", description: "Shrink a photo to 20 KB or less for online forms.", icon: "FileDown" },
    { name: "Compress Image to 50KB", slug: "compress-image-to-50kb", description: "Shrink a photo to 50 KB or less with the best quality that fits.", icon: "FileDown" },
    { name: "Compress Image to 100KB", slug: "compress-image-to-100kb", description: "Shrink a photo to 100 KB or less for uploads and email.", icon: "FileDown" },
    { name: "Background Remover", slug: "background-remover", description: "Remove an image background locally and download a transparent PNG.", icon: "ScanLine", popular: true },
    { name: "Image Resizer", slug: "image-resizer", description: "Set exact dimensions while preserving aspect ratio.", icon: "Scaling" },
    { name: "JPG to PNG", slug: "jpg-to-png", description: "Convert JPG images to lossless PNG files.", icon: "RefreshCw" },
    { name: "PNG to JPG", slug: "png-to-jpg", description: "Create compact JPG files from PNG images.", icon: "RefreshCw" },
    { name: "WebP to JPG", slug: "webp-to-jpg", description: "Convert WebP images to widely supported JPG files.", icon: "RefreshCw" },
    { name: "Image Cropper", slug: "image-cropper", description: "Crop an image precisely before downloading.", icon: "Crop" },
    { name: "Image Rotator", slug: "image-rotator", description: "Rotate or flip images directly in your browser.", icon: "RotateCw" },
    { name: "Image to WebP", slug: "image-to-webp", description: "Convert common images to efficient WebP format.", icon: "FileImage" },
    { name: "Image Watermark", slug: "image-watermark", description: "Add your own text to the corner of an image.", icon: "Stamp" },
    { name: "Passport Photo Maker", slug: "passport-photo", description: "Crop a photo to passport size and print multiple copies on one sheet.", icon: "SquareUser" },
    { name: "Signature Resizer", slug: "signature-resizer", description: "Clean, crop, and resize a signature for online forms.", icon: "Signature" },
    { name: "Image to Text", slug: "image-to-text", description: "Extract text from photos and scans with OCR.", icon: "ScanText" },
  ]},
  { id: "text", name: "Text Tools", shortName: "Text", path: "/text-tools", description: "Count, clean, format, sort, and transform text instantly.", accent: "cyan", icon: "Type", tools: [
    { name: "Word Counter", slug: "word-counter", description: "Count words, characters, lines, and reading time.", icon: "ListOrdered", popular: true },
    { name: "Character Counter", slug: "character-counter", description: "Measure characters with and without spaces.", icon: "TextCursorInput" },
    { name: "Uppercase Converter", slug: "uppercase-converter", description: "Convert text to uppercase in one click.", icon: "CaseUpper" },
    { name: "Lowercase Converter", slug: "lowercase-converter", description: "Convert text to consistent lowercase.", icon: "CaseLower" },
    { name: "Title Case Converter", slug: "title-case-converter", description: "Format headings in readable title case.", icon: "Heading" },
    { name: "Remove Extra Spaces", slug: "remove-extra-spaces", description: "Clean repeated spaces and blank lines.", icon: "BetweenHorizontalEnd" },
    { name: "Remove Duplicate Lines", slug: "remove-duplicate-lines", description: "Keep one copy of every unique line.", icon: "ListX" },
    { name: "Text Reverser", slug: "text-reverser", description: "Flip text so the last character comes first.", icon: "IterationCcw" },
    { name: "Text Sorter", slug: "text-sorter", description: "Sort lines alphabetically or numerically.", icon: "ArrowDownAZ" },
    { name: "Reading Time", slug: "reading-time-calculator", description: "Estimate reading and speaking duration.", icon: "Clock3" },
  ]},
  { id: "developer", name: "Developer Tools", shortName: "Developer", path: "/developer-tools", description: "Format, validate, encode, decode, test, and convert safely.", accent: "emerald", icon: "Code2", tools: [
    { name: "JSON Formatter", slug: "json-formatter", description: "Format minified JSON into readable structure.", icon: "Braces", popular: true },
    { name: "JSON Validator", slug: "json-validator", description: "Find JSON syntax errors with useful feedback.", icon: "BadgeCheck" },
    { name: "Base64 Encoder", slug: "base64-encoder", description: "Encode UTF-8 text safely as Base64.", icon: "Binary" },
    { name: "Base64 Decoder", slug: "base64-decoder", description: "Decode Base64 back into readable text.", icon: "Binary" },
    { name: "URL Encoder", slug: "url-encoder", description: "Encode text for safe use in URLs.", icon: "Link2" },
    { name: "URL Decoder", slug: "url-decoder", description: "Decode percent-encoded URL text.", icon: "Unlink2" },
    { name: "UUID Generator", slug: "uuid-generator", description: "Generate secure RFC 4122 version 4 identifiers.", icon: "Fingerprint" },
    { name: "Timestamp Converter", slug: "timestamp-converter", description: "Convert Unix timestamps and readable dates.", icon: "ClockArrowUp" },
    { name: "Regex Tester", slug: "regex-tester", description: "Test regular expressions without executing code.", icon: "Regex" },
    { name: "Color Converter", slug: "color-converter", description: "Convert colors across HEX, RGB, and HSL.", icon: "Palette" },
  ]},
];

export const allTools = categories.flatMap((category) => category.tools.map((tool) => ({ ...tool, category })));
export function getCategoryByPath(path: string) { return categories.find((category) => category.path === `/${path}`); }
export function getTool(categoryPath: string, slug: string) { const category = getCategoryByPath(categoryPath); const tool = category?.tools.find((item) => item.slug === slug); return category && tool ? { category, tool } : undefined; }

/** Ranks tools for a search query: name prefix first, then name match, then description/category match. Every word must match. */
export function searchTools(query: string, limit = 8) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean); if (!words.length || query.trim().length < 2) return [];
  return allTools
    .map((tool) => { const name = tool.name.toLowerCase(); const haystack = `${name} ${tool.description} ${tool.category.name} ${tool.slug}`.toLowerCase(); if (!words.every((word) => haystack.includes(word))) return null; const phrase = words.join(" "); return { tool, score: name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 : words.every((word) => name.includes(word)) ? 2 : 3 }; })
    .filter((entry): entry is { tool: (typeof allTools)[number]; score: number } => entry !== null)
    .sort((a, b) => a.score - b.score).slice(0, limit).map((entry) => entry.tool);
}
