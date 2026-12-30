// #region Imports

import type { IDocumentFontCut } from './IDocumentFontCut.js';

// #endregion

/**
 * Names the files that print a text, the preferred one first.
 *
 * @public
 * @param cut - The cut of the text.
 * @returns The paths below the folder `fonts`.
 */
export function typefaceFiles({ path, fallback }: IDocumentFontCut): readonly string[] {
    return [`${path}-latin.ttf`, `${path}-latin-ext.ttf`, `noto-v1/${fallback}.ttf`];
}
