// #region Imports

import type { IDocumentFact } from './IDocumentFact.js';
import type { IDocumentPayment } from './IDocumentPayment.js';
import type { IDocumentPicture } from './IDocumentPicture.js';
import type { IDocumentPosition } from './IDocumentPosition.js';
import type { IDocumentSection } from './IDocumentSection.js';
import type { IDocumentSignature } from './IDocumentSignature.js';
import type { IDocumentTableCell } from './IDocumentTableCell.js';
import type { IDocumentTableColumn } from './IDocumentTableColumn.js';
import type { IDocumentTextBlock } from './IDocumentTextBlock.js';

// #endregion

/**
 * A part of the running content. `AREAS` is the place where the design prints contact, steps, reputation, awards and location.
 *
 * @public
 */
export type DocumentPart =
    | { readonly type: 'TEXT'; readonly paragraphs: readonly string[] }
    | { readonly type: 'HEADING'; readonly text: string }
    | {
          readonly type: 'POSITIONS';
          readonly currency: string;
          readonly rows: readonly IDocumentPosition[];
          // Column titles where net and gross amounts stand side by side.
          readonly priceLabels?: { readonly unit: string; readonly total: string };
      }
    | { readonly type: 'TOTALS'; readonly rows: readonly IDocumentFact[]; readonly total: IDocumentFact }
    | { readonly type: 'TABLE'; readonly columns: readonly IDocumentTableColumn[]; readonly rows: readonly (readonly IDocumentTableCell[])[] }
    | { readonly type: 'SECTIONS'; readonly sections: readonly IDocumentSection[] }
    | {
          readonly type: 'CLOSING';
          readonly paragraphs: readonly string[];
          readonly greeting: string;
          readonly name: string;
          readonly lines: readonly string[];
          readonly notice: string | null;
      }
    | { readonly type: 'ACCEPTANCE'; readonly heading: string; readonly text: string | null; readonly signature: IDocumentSignature }
    | { readonly type: 'PAYMENT'; readonly payment: IDocumentPayment }
    | { readonly type: 'NOTICE'; readonly text: string }
    | {
          readonly type: 'PICTURES';
          readonly heading: string;
          // Shows every picture complete and across the page up to this height; otherwise cropped in two columns.
          readonly completeUpTo?: number;
          readonly pictures: readonly IDocumentPicture[];
      }
    | { readonly type: 'TERMS'; readonly blocks: readonly IDocumentTextBlock[] }
    | { readonly type: 'AREAS' };
