# ToolAura

ToolAura is a privacy-conscious, all-in-one online tools platform built with Next.js, React, TypeScript, and Tailwind CSS.

## Current status

The enhanced working release includes:

- Responsive homepage and five tool category pages
- Search and dedicated pages for every tool
- Light and dark themes
- Reusable layout, cards, icons, and UI primitives
- About, Contact, FAQ, Privacy, Terms, and Disclaimer pages
- Metadata, canonical URLs, sitemap, robots.txt, and custom favicon
- Working text and developer transformations with copy/download
- Browser Canvas image conversion, compression, resizing, cropping, rotation, and watermarking
- Local image background removal and a dedicated file-size reducer
- Local PDF merge, split, lossless compression, conversion, rotation, organization, watermarking, AES-256 protection, and unlocking
- DOCX/TXT to PDF conversion with an in-browser document preview
- Scroll reveals, micro-interactions, reduced-motion support, progress, success, and error states

PDF and image processing runs locally in the browser.

## Local development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL`: canonical production URL
- `CONTACT_EMAIL`: public support address
- `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`: optional future AdSense publisher ID

Never expose a secret using a `NEXT_PUBLIC_` variable.

## Quality checks

```bash
npm run lint
npm run build
```

## Important capability notes

- PDF compression is lossless. Already optimized PDFs may not become smaller.
- PDF password protection uses local QPDF WebAssembly with AES-256.
- PDF-to-JPG renders selected pages locally and downloads multiple pages as a ZIP.
- Image to Text uses `tesseract.js` (Apache-2.0). Its engine and language data are downloaded from a public CDN on first use; images are processed in the browser.
- Background removal uses `@imgly/background-removal`, which is distributed under the AGPL. Review its license obligations or obtain an appropriate commercial license before a closed-source production launch.

## Deployment

Set the environment variables in Vercel, import the repository, and deploy. Update `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain before the production build. No database is required for the initial release.

ToolAura does not contain or require automated GitHub publishing; repository pushes remain owner-controlled.
