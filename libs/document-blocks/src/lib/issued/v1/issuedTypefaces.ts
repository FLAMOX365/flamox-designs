// #region Imports

import type { IssuedDocumentFont } from '@flamox365/document-model';
import type { IDocumentTypeface } from '../../engine/IDocumentTypeface.js';

// #endregion

/**
 * A typeface of version 1. `INTER` belongs to one layout and could not be chosen.
 *
 * @public
 */
export type IssuedTypeface = Exclude<IssuedDocumentFont, 'LAYOUT'> | 'INTER';

/**
 * The font files of every typeface of version 1.
 *
 * @public
 */
export const issuedTypefaces: Readonly<Record<IssuedTypeface, IDocumentTypeface>> = {
    MANROPE: cutsOf('manrope', 'NotoSans'),
    DM_SANS: cutsOf('dm-sans', 'NotoSans'),
    NEWSREADER: cutsOf('newsreader', 'NotoSerif', true),
    OUTFIT: cutsOf('outfit', 'NotoSans'),
    ARCHIVO: cutsOf('archivo', 'NotoSans'),
    BRICOLAGE: cutsOf('bricolage-grotesque', 'NotoSans'),
    JAKARTA: cutsOf('plus-jakarta-sans', 'NotoSans'),
    SOURCE_SERIF: cutsOf('source-serif-4', 'NotoSerif'),
    INTER: cutsOf('inter', 'NotoSans'),
};

function cutsOf(name: string, noto: 'NotoSans' | 'NotoSerif', hasItalic = false): IDocumentTypeface {
    const regular = { path: `documents-v1/${name}-regular`, fallback: `${noto}-Regular` } as const;
    return {
        regular,
        strong: { path: `documents-v1/${name}-strong`, fallback: `${noto}-Bold` },
        display: { path: `documents-v1/${name}-display`, fallback: `${noto}-Bold` },
        italic: hasItalic ? { path: `documents-v1/${name}-italic`, fallback: `${noto}-Regular` } : regular,
    };
}
