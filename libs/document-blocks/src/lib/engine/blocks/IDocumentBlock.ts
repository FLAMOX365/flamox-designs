// #region Imports

import type { DocumentCanvas } from '../DocumentCanvas.js';

// #endregion

/**
 * Content of known width that can be drawn and, where it makes sense, continued on the next page.
 *
 * @public
 */
export interface IBlockLayout {
    /**
     * The height in pixels.
     *
     * @public
     * @readonly
     */
    readonly height: number;

    /**
     * Distance from the top to the first line of text; neighboring cells of a table row share it.
     *
     * @public
     * @readonly
     */
    readonly baseline?: number;

    /**
     * Draws the content at a place.
     *
     * @public
     * @param canvas - The page.
     * @param x - The left edge.
     * @param y - The upper edge.
     */
    paint(canvas: DocumentCanvas, x: number, y: number): void;

    /**
     * Divides the content into a part that fits into the available height and the rest.
     *
     * @public
     * @param available - The height in pixels.
     * @returns Both parts, or `null` when nothing useful fits.
     */
    split?(available: number): readonly [IBlockLayout, IBlockLayout] | null;
}

/**
 * A part of the content that arranges itself in a given width.
 *
 * @public
 */
export interface IDocumentBlock {
    /**
     * A heading stays on the page of the content below it.
     *
     * @public
     * @readonly
     */
    readonly keepsWithNext?: boolean;

    /**
     * Arranges the block in a width.
     *
     * @public
     * @param width - The width in pixels.
     * @returns The arranged content.
     */
    layout(width: number): IBlockLayout;
}

/**
 * Content without a height.
 *
 * @public
 */
export const EMPTY_LAYOUT: IBlockLayout = { height: 0, paint: () => undefined };
