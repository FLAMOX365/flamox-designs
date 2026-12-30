// #region Imports

import { describe, expect, it } from 'vitest';
import type { DocumentFontSet } from './DocumentFontSet.js';
import { type ITextStyle, Typesetter } from './Typesetter.js';

// #endregion

/** Every character is as wide as a third of its size, so that sizes and widths hardly ever divide evenly. */
const fonts = { width: (text: string) => [...text].length / 3 } as unknown as DocumentFontSet;
const style: ITextStyle = { role: 'strong', size: 11, leading: 16, color: '#000000' };

describe('Typesetter', () => {
    it('keeps a word whole after it was fitted to the width', () => {
        const type = new Typesetter(fonts);
        const word = 'Specksteinverkleidung';

        for (let width = 20; width < 77; width += 0.37) {
            const lines = type.lines([{ text: word }], type.fit(word, style, width), width);

            expect(lines.map((line) => line.pieces.map((piece) => piece.text).join(''))).toEqual([word]);
        }
    });

    it('divides a word that is too wide without losing a character', () => {
        const lines = new Typesetter(fonts).lines([{ text: 'Specksteinverkleidung' }], style, 40);

        expect(lines.length).toBeGreaterThan(1);
        expect(lines.flatMap((line) => line.pieces.map((piece) => piece.text)).join('')).toBe('Specksteinverkleidung');
    });
});
