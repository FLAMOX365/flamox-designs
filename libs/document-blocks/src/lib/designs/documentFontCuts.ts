// #region Imports

import { headingStyle, shippedFonts, type ShippedFontId } from '@flamox365/design-model';
import type { IDocumentFontCut } from '../engine/IDocumentFontCut.js';
import type { IDocumentTypeface } from '../engine/IDocumentTypeface.js';

// #endregion

type TextCuts = Omit<IDocumentTypeface, 'display'>;

// Issued documents read these files again, so an existing entry never changes. A new font gets a new folder.
const folders: Readonly<Record<ShippedFontId, { readonly text: string; readonly heading: string; readonly hasItalic: boolean }>> = {
    inter: { text: 'documents-v1', heading: 'documents-v2', hasItalic: false },
    manrope: { text: 'documents-v1', heading: 'documents-v2', hasItalic: false },
    'dm-sans': { text: 'documents-v1', heading: 'documents-v2', hasItalic: false },
    outfit: { text: 'documents-v1', heading: 'documents-v2', hasItalic: false },
    archivo: { text: 'documents-v1', heading: 'documents-v2', hasItalic: false },
    'bricolage-grotesque': { text: 'documents-v1', heading: 'documents-v2', hasItalic: false },
    'plus-jakarta-sans': { text: 'documents-v1', heading: 'documents-v2', hasItalic: false },
    nunito: { text: 'documents-v2', heading: 'documents-v2', hasItalic: false },
    newsreader: { text: 'documents-v1', heading: 'documents-v2', hasItalic: true },
    'source-serif-4': { text: 'documents-v1', heading: 'documents-v2', hasItalic: false },
};

/**
 * The cuts of the running text of every font that ships with the packages.
 *
 * @public
 */
export const documentTextCuts = Object.fromEntries(
    shippedFonts.map(({ id, serif }): [ShippedFontId, TextCuts] => {
        const { text, hasItalic } = folders[id];
        const noto = serif ? 'NotoSerif' : 'NotoSans';
        const regular: IDocumentFontCut = { path: `${text}/${id}-regular`, fallback: `${noto}-Regular` };
        return [
            id,
            {
                regular,
                strong: { path: `${text}/${id}-strong`, fallback: `${noto}-Bold` },
                italic: hasItalic ? { path: `${text}/${id}-italic`, fallback: `${noto}-Regular` } : regular,
            },
        ];
    }),
) as Readonly<Record<ShippedFontId, TextCuts>>;

/**
 * The cut of the headings of every font that ships with the packages.
 *
 * @public
 */
export const documentHeadingCuts = Object.fromEntries(
    shippedFonts.map(({ id, serif }): [ShippedFontId, IDocumentFontCut] => [
        id,
        { path: `${folders[id].heading}/${id}-heading`, fallback: `${serif ? 'NotoSerif' : 'NotoSans'}-${headingStyle(id).weight < 600 ? 'Regular' : 'Bold'}` },
    ]),
) as Readonly<Record<ShippedFontId, IDocumentFontCut>>;
