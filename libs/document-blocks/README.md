# @flamox365/document-blocks

Draws [offers, invoices, reminders and reports](https://github.com/FLAMOX365/flamox-designs#readme) as PDF files in the designs of [`@flamox365/design-model`](https://github.com/FLAMOX365/flamox-designs/tree/main/libs/design-model).

The package runs in Node.js and brings its fonts along. Contents, settings and labels are typed in [`@flamox365/document-model`](https://github.com/FLAMOX365/flamox-designs/tree/main/libs/document-model). The texts around the content are the labels of `DocumentIntl`, in English until the application assigns its translations.

```ts
import { currentLayoutVersion, DocumentPdfRenderer } from '@flamox365/document-blocks';
import { DocumentIntl } from '@flamox365/document-model';

const renderer = new DocumentPdfRenderer();
const design = { schemaVersion: 2, layoutVersion: currentLayoutVersion(settings.design), settings, ...organization };
const pdf = await renderer.render(content, design, new DocumentIntl('en'), picture);
```

- `DocumentPdfRenderer` always creates the same file from the same content, design, labels and picture. Store the sealed design with an issued document to draw it again later.
- The address window, the fold and punch marks, the margins and the legal details stay in place in every design and with every option. The page is always white paper.
- `currentLayoutVersion` tells which drawing of a design applies today. An unknown design, drawing or font throws a `RangeError`, so a document never appears in another look.
- `documentFontFiles` lists every font file and `documentFontFolder` tells where they are. A bundled application copies the whole folder `fonts` and passes a reader for it: `new DocumentPdfRenderer(new DocumentFontFiles({ load: (path) => read(path) }))`.

## Changing a design

Issued documents must stay the same to the last byte. The files in `tests/issued-v1` prove it.

- Never change a class that a published version has used. Add a new class and append it to the design in `documentLayoutVersions`. Its position in the list is its number. Everything in `src/lib/engine` and `src/lib/layouts` draws issued documents as well.
- Never change a published font file, because its letters are part of every document. Put new cuts into a new folder below `fonts`.
- A new design gets its own class in `src/lib/designs` and one entry in `documentLayoutVersions`. A new font gets its files in `fonts` and one entry each in `documentTextCuts` and `documentHeadingCuts`.
