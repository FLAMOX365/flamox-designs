// #region Imports

import type { IDocumentTypeface } from './engine/IDocumentTypeface.js';
import type { DocumentLayout, IDocumentLayoutContext } from './layouts/DocumentLayout.js';
import type { IDocumentStyle } from './layouts/IDocumentStyle.js';

// #endregion

/**
 * Everything the renderer needs to draw a sealed design.
 *
 * @public
 */
export interface IDocumentDrawing {
    /**
     * The typeface of the document.
     *
     * @public
     * @readonly
     */
    readonly typeface: IDocumentTypeface;

    /**
     * The colors and measures of the document.
     *
     * @public
     * @readonly
     */
    readonly style: IDocumentStyle;

    /** Whether the hyphen stays as narrow as in running text. Documents of the first version were issued with a wide one. */
    readonly hasNarrowHyphen?: true;

    /**
     * Creates the layout of one document.
     *
     * @public
     * @param context - The content and the prepared look.
     * @returns The layout.
     */
    create(context: IDocumentLayoutContext): DocumentLayout;
}
