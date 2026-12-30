// #region Imports

import type { IDocumentFact } from './IDocumentFact.js';

// #endregion

/**
 * The content of a cover page.
 *
 * @public
 */
export interface IDocumentCover {
    /**
     * What the document is about.
     *
     * @public
     * @readonly
     */
    readonly project: string;

    /**
     * The facts of the cover page.
     *
     * @public
     * @readonly
     */
    readonly facts: readonly IDocumentFact[];
}
