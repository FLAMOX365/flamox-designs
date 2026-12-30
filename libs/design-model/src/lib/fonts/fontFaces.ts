// #region Imports

import type { IFont } from './IFont.js';

// #endregion

const subsets = [
    { name: 'cyrillic', range: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116' },
    { name: 'latin-ext', range: 'U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0' },
    { name: 'latin', range: 'U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+2122,U+2212' },
] as const;

/**
 * Writes the `@font-face` rules of a shipped font under its plain name.
 *
 * @public
 * @param font - A font of the directory. A system font needs no rule.
 * @param folder - The address of the folder `fonts` of this package, without a slash at the end.
 * @returns The rules of every cut and script, or an empty text.
 */
export function fontFaces(font: IFont, folder: string): string {
    if (font.system) return '';
    return subsets
        .filter(({ name }) => name !== 'cyrillic' || font.cyrillic)
        .flatMap(({ name, range }) =>
            (font.italic ? ['normal', 'italic'] : ['normal']).map(
                (style) =>
                    `@font-face{font-family:'${font.name}';font-style:${style};font-weight:200 800;font-display:swap;src:url(${folder}/${font.id}/files/${font.id}-${name}-wght-${style}.woff2) format('woff2');unicode-range:${range}}`,
            ),
        )
        .join('');
}
