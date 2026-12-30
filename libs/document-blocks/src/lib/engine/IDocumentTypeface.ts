// #region Imports

import type { DocumentFontRole } from './DocumentFontSet.js';
import type { IDocumentFontCut } from './IDocumentFontCut.js';

// #endregion

/**
 * The cut that prints each task of a text. Headings may come from another font than the running text.
 *
 * @public
 */
export type IDocumentTypeface = Readonly<Record<DocumentFontRole, IDocumentFontCut>>;
