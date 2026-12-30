// #region Imports

import type { EmailPaint } from '../paint/EmailPaint.js';
import type { IEmailAreaStyle } from './IEmailAreaStyle.js';
import type { IEmailTextStyle } from './IEmailTextStyle.js';
import type { IEmailTypeface } from './IEmailTypeface.js';

// #endregion

/** The measures and helpers that every drawing function receives. */
export interface IEmailRenderContext {
    readonly paint: EmailPaint;
    readonly text: IEmailTextStyle;
    readonly area: IEmailAreaStyle;
    readonly headingFace: IEmailTypeface;
    readonly textFace: IEmailTypeface;
    /** Applies the chosen corners to a rounding that the design draws with soft corners. */
    readonly round: (radius: number) => number;
    /** Applies the chosen spacing to a vertical distance, in whole pixels. */
    readonly space: (distance: number) => number;
}
