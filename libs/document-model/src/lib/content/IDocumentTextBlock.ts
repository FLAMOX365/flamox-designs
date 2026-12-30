// #region Imports

import type { IDocumentTextRun } from './IDocumentTextRun.js';

// #endregion

/**
 * A paragraph, heading or list entry of a longer text, in reading order.
 *
 * @public
 */
export interface IDocumentTextBlock {
    /**
     * The heading level from one to six. Paragraphs and list entries have `null`.
     *
     * @public
     * @readonly
     */
    readonly headingDepth: number | null;

    /**
     * The nesting level of lists and quotations.
     *
     * @public
     * @readonly
     */
    readonly indent: number;

    /**
     * The bullet or number in front of a list entry.
     *
     * @public
     * @readonly
     */
    readonly marker: string | null;

    /**
     * The parts of the text.
     *
     * @public
     * @readonly
     */
    readonly runs: readonly IDocumentTextRun[];
}
