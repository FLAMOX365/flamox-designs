# @flamox365/document-model

Settings, sealed designs and contents of [documents such as offers and invoices](https://github.com/FLAMOX365/flamox-designs#readme).

The package is plain TypeScript with zod. It draws nothing, so an editor or an API uses it without loading fonts or a PDF library. [`@flamox365/document-blocks`](https://github.com/FLAMOX365/flamox-designs/tree/main/libs/document-blocks) draws the documents.

```ts
import { defaultDocumentDesign, documentDesignSettingsSchema, normalizeDocumentDesign, readSealedDocumentDesign } from '@flamox365/document-model';

const settings = normalizeDocumentDesign(documentDesignSettingsSchema.parse({ ...defaultDocumentDesign, surface: 'GRADIENT' }));
const sealed = readSealedDocumentDesign(snapshot.design);
```

- `documentDesignSettingsSchema` checks the choices of an organization. Design, colors, fonts, corners, spacing and ground are the shared look of `@flamox365/design-model`. Light and dark are missing, because paper is always light.
- `readDocumentDesign` reads stored settings of another version of the package. It replaces only what it cannot read and names it.
- `IDocumentContent` describes everything a document says, independent of its look.
- `DocumentIntl` holds every text a document prints around its content, in English. The application assigns its translations. An issued document needs the same labels whenever it is drawn again.
- `sealedDocumentDesignSchema` checks the design that travels with an issued document, in every form that was ever sealed.
- Everything below `issued` belongs to documents that already exist and never changes. A new form gets a new schema version.
