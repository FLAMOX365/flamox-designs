// #region Imports

import type { DocumentPaint } from '../engine/DocumentCanvas.js';
import type { DocumentFontRole } from '../engine/DocumentFontSet.js';

// #endregion

/**
 * The resolved look of one document. Every color is a text like `#rrggbb`.
 *
 * @public
 */
export interface IDocumentStyle {
    /**
     * The color of texts.
     *
     * @public
     * @readonly
     */
    readonly ink: string;

    /**
     * The color of emphasized texts and of the lines that belong to them.
     *
     * @public
     * @readonly
     */
    readonly emphasis: string;

    /**
     * The color of titles and headings.
     *
     * @public
     * @readonly
     */
    readonly title: string;

    /**
     * The cut that prints headings.
     *
     * @public
     * @readonly
     */
    readonly headingRole: DocumentFontRole;

    /**
     * The additional distance between the letters of a heading as a share of its size.
     *
     * @public
     * @readonly
     */
    readonly headingTracking: (size: number) => number;

    /**
     * The factor for the white space between the parts of the content and inside the rows of a table.
     *
     * @public
     * @readonly
     */
    readonly spacing: number;

    /**
     * A surface in the second color. It is light when toner is to be saved.
     *
     * @public
     * @readonly
     */
    readonly second: string;

    /**
     * The text on that surface.
     *
     * @public
     * @readonly
     */
    readonly onSecond: string;

    /**
     * The second color for text on white.
     *
     * @public
     * @readonly
     */
    readonly secondText: string;

    /**
     * The second color for strong rules, also when the surfaces are light.
     *
     * @public
     * @readonly
     */
    readonly secondRule: string;

    /**
     * The color of quiet texts.
     *
     * @public
     * @readonly
     */
    readonly mute: string;

    /**
     * The color of thin lines.
     *
     * @public
     * @readonly
     */
    readonly line: string;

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
     * The brand color for text and thin lines on white.
     *
     * @public
     * @readonly
     */
    readonly accent: string;

    /**
     * The large surface in the brand color: a color, a gradient or, to save toner, a light tint.
     *
     * @public
     * @readonly
     */
    readonly fill: DocumentPaint;

    /**
     * The text on the large surface.
     *
     * @public
     * @readonly
     */
    readonly onFill: string;

    /**
     * The brand color for strong rules, also when the surfaces are light.
     *
     * @public
     * @readonly
     */
    readonly strong: string;

    /**
     * A quiet line in the brand color.
     *
     * @public
     * @readonly
     */
    readonly softRule: string;

    /**
     * The surface of a total and of a table head.
     *
     * @public
     * @readonly
     */
    readonly solid: string;

    /**
     * The text on that surface.
     *
     * @public
     * @readonly
     */
    readonly onSolid: string;

    /**
     * A dark tile. It is light when toner is to be saved.
     *
     * @public
     * @readonly
     */
    readonly tile: string;

    /**
     * The text on that tile.
     *
     * @public
     * @readonly
     */
    readonly onTile: string;

    /**
     * The light ground of quiet areas.
     *
     * @public
     * @readonly
     */
    readonly tint: string;

    /**
     * The radius of surfaces in pixels.
     *
     * @public
     * @readonly
     */
    readonly radius: number;

    /**
     * Whether toner is to be saved.
     *
     * @public
     * @readonly
     */
    readonly isPrintFriendly: boolean;

    /**
     * Whether the large surface needs the light logo.
     *
     * @public
     * @readonly
     */
    readonly hasDarkFill: boolean;

    /**
     * Whether the normal logo needs a white plate on the large surface.
     *
     * @public
     * @readonly
     */
    readonly needsLogoPlate: boolean;
}
