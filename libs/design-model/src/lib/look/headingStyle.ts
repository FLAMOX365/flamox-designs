// #region Imports

import { findFont } from '../fonts/fonts.js';

// #endregion

/** From this size in pixels a heading carries the narrow spacing of its font. */
const LARGE_HEADING_SIZE = 24;

/** Small headings keep almost their natural spacing, otherwise their words run into each other. */
const SMALL_HEADING_TRACKING = -0.008;

interface IHeadingStyle {
    readonly weight: number;
    /** The spacing of large headings as a share of the font size. */
    readonly tracking: number;
    /** The spacing of a heading with this size in pixels as a share of the font size. */
    readonly trackingAt: (size: number) => number;
}

/**
 * The weight and the letter spacing of headings. Serifs look right lighter and closer together.
 *
 * @public
 * @param font - The identifier of the heading font.
 * @returns The weight and the letter spacing in `em`.
 */
export function headingStyle(font: string): IHeadingStyle {
    const { weight, tracking } = findFont(font).serif ? { weight: 400, tracking: -0.043 } : { weight: 600, tracking: -0.022 };
    return { weight, tracking, trackingAt: (size) => (size < LARGE_HEADING_SIZE ? SMALL_HEADING_TRACKING : tracking) };
}
