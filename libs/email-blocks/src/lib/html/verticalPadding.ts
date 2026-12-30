// #region Imports

import type { IEmailRenderContext } from '../models/IEmailRenderContext.js';

// #endregion

/** Applies the chosen spacing to the upper and lower side of a padding with two to four values. */
export function verticalPadding(context: IEmailRenderContext, padding: string): string {
    return padding
        .split(' ')
        .map((side, index) => (index % 2 === 0 ? `${context.space(Number.parseInt(side, 10))}px` : side))
        .join(' ');
}
