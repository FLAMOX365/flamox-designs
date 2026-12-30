// #region Imports

import { vi } from 'vitest';
import { DocumentCanvas } from '../engine/DocumentCanvas.js';
import type { IPrintedText } from './IPrintedText.js';

// #endregion

/**
 * Records every text that documents print from now on, in drawing order and with its place on the page.
 *
 * @public
 * @returns The list that grows with every text.
 */
export function recordPrintedTexts(): IPrintedText[] {
    const texts: IPrintedText[] = [];
    const print = DocumentCanvas.prototype.text;
    vi.spyOn(DocumentCanvas.prototype, 'text').mockImplementation(function (this: DocumentCanvas, value, placement) {
        const width = print.call(this, value, placement);
        if (value.trim().length > 0) {
            const { x, baseline, size } = placement;
            texts.push({ page: this.pageNumber, text: value, x, baseline, size, width });
        }
        return width;
    });
    return texts;
}
