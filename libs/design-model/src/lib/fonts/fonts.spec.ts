// #region Imports

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { defaultFont, findFont, fonts, isFontId, shippedFonts } from './fonts.js';

// #endregion

const released: { readonly fonts: readonly string[] } = JSON.parse(readFileSync(new URL('../../../released-ids.json', import.meta.url), 'utf8'));

describe('fonts', () => {
    it('keeps the list of permanent identifiers complete', () => {
        // Add a new identifier to released-ids.json. Never remove one: stored looks use it.
        expect(fonts.map(({ id }) => id).sort()).toEqual([...released.fonts].sort());
    });

    it('ships the default, because a PDF has no other font', () => {
        expect(shippedFonts).toContain(defaultFont);
    });

    it('refuses an unknown identifier', () => {
        expect(isFontId('constructor')).toBe(false);
        expect(() => findFont('unknown')).toThrow(RangeError);
    });
});
