// #region Imports

import type { DocumentLayout, IDocumentLayoutContext } from '../layouts/DocumentLayout.js';

// #endregion

/**
 * One drawing of a design. Issued documents refer to it, so it never changes in a visible way.
 *
 * @public
 */
export interface IDocumentLayoutVersion {
    /**
     * The size of texts in pixels.
     *
     * @public
     * @readonly
     */
    readonly fontSize: number;

    /**
     * The height of a line of text in pixels.
     *
     * @public
     * @readonly
     */
    readonly leading: number;

    /**
     * The factor by which the drawing changes the common radius of the chosen corners.
     *
     * @public
     * @readonly
     */
    readonly rounding: number;

    /**
     * Creates the layout of one document.
     *
     * @public
     * @param context - The content and the prepared look.
     * @returns The layout.
     */
    create(context: IDocumentLayoutContext): DocumentLayout;
}
