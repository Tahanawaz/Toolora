# Translations to review

JSON cannot hold comments, so the `// TODO: review` notes live here. All four
translations were machine-written and have not been checked by a native speaker.
Start with the keys below, which are the least certain.

## All languages

- [ ] TODO: review — `tools.*.title`: search-style page titles. Compare with real search terms in Search Console after a few weeks.
- [ ] TODO: review — `privacy.*`, `terms.*`, `disclaimer.*`: legal wording. Get it checked before relying on it. The English text is still a template.
- [ ] TODO: review — `passport.preset35`, `passport.preset51`: country and visa size claims (translated as written in English).

## Hindi (`hi.json`)

- [ ] TODO: review — `home.heroFirst`, `home.heroMarked`, `home.heroLast`: headline rhythm.
- [ ] TODO: review — `tools.watermark-pdf`, `pdf.watermarkDefault`: "वॉटरमार्क" and "गोपनीय".
- [ ] TODO: review — `toolPage.freeQ`, `toolPage.more`: the tool name is inserted into the sentence.
- [ ] TODO: review — `signature.*`: "सिग्नेचर" versus "हस्ताक्षर".

## Indonesian (`id.json`)

- [ ] TODO: review — `tools.watermark-pdf`, `tools.image-watermark`: "Watermark" versus "tanda air".
- [ ] TODO: review — `tools.background-remover`: "Hapus Background" (common search term) versus "Hapus Latar".
- [ ] TODO: review — `tools.passport-photo`: "Pas Foto".

## Spanish (`es.json`)

- [ ] TODO: review — `tools.passport-photo`: "Foto carnet" (Spain) versus "foto tamaño pasaporte" (Latin America).
- [ ] TODO: review — `tools.image-rotator`, `tools.rotate-pdf`: "Girar" versus "Rotar".
- [ ] TODO: review — `tools.regex-tester`, `tools.timestamp-converter`: developer jargon.

## Portuguese, Brazil (`pt-BR.json`)

- [ ] TODO: review — `tools.passport-photo`: "Foto 3x4 e de passaporte".
- [ ] TODO: review — `tools.text-reverser`: "Escrever texto ao contrário".

## Not translated

- Error messages that come straight from third-party libraries (PDF, OCR) stay in English.
- The OCR tool reads English, Urdu, Hindi and Arabic only, so Spanish, Portuguese and Indonesian text has no dedicated recognition option.
