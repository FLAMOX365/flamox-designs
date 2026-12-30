// #region Imports

import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { fontFaces } from './fontFaces.js';
import { fonts, shippedFonts } from './fonts.js';

// #endregion

const files = new URL('../../../../../node_modules/@fontsource-variable/', import.meta.url);

describe('fontFaces', () => {
    it('matches the style sheet in the folder "fonts"', async () => {
        // Arrange and act
        const styles = `${shippedFonts.map((font) => fontFaces(font, '.')).join('\n')}\n`;
        // Assert: after adding a font, "yarn nx test design-model -u" writes the file anew.
        await expect(styles).toMatchFileSnapshot('../../../fonts/fonts.css');
    });

    it.each(shippedFonts)('names only existing files of "$id"', (font) => {
        const urls = [...fontFaces(font, '.').matchAll(/url\(\.\/([^)]+)\)/gu)].map(([, url]) => url as string);
        expect(urls.length).toBeGreaterThan(1);
        expect(urls.filter((url) => !existsSync(new URL(url, files)))).toEqual([]);
    });

    it('needs no rule for a font that every device has', () => {
        expect(fonts.filter(({ system }) => system).map((font) => fontFaces(font, '.'))).toEqual(['', '']);
    });
});
