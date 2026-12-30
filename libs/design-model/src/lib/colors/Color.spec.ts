// #region Imports

import { describe, expect, it } from 'vitest';
import { Color } from './Color.js';

// #endregion

const steps = ['00', '33', '66', '99', 'cc', 'ff'];
const colors = steps.flatMap((red) => steps.flatMap((green) => steps.map((blue) => Color.parse(`#${red}${green}${blue}`))));

describe('Color', () => {
    it('keeps text readable on every part of a gradient', () => {
        const unreadable = colors
            .map((color) => color.asSurface())
            .filter((color) => color.gradient().some((stop) => stop.contrastTo(color.textColor()) < 4.5));
        expect(unreadable.map(String)).toEqual([]);
    });

    it('reads stored colors in both lengths', () => {
        expect([' #ABC ', 'aabbcc', '#aabbcc'].map((value) => Color.read(value)?.toString())).toEqual(['#aabbcc', '#aabbcc', '#aabbcc']);
        expect([null, undefined, '', '#abcd', 'red', '#fff}'].map((value) => Color.read(value))).toEqual([null, null, null, null, null, null]);
    });

    it('moves a color only as far as the asked contrast needs', () => {
        const yellow = Color.parse('#ffe600');
        expect(yellow.readableOn(Color.white, 1.1).toString()).toBe('#ffe600');
        expect(yellow.readableOn(Color.white, 3).contrastTo(Color.white)).toBeGreaterThanOrEqual(3);
    });

    it('mixes two colors', () => {
        expect(Color.white.mix(Color.black, 0.5).toString()).toBe('#808080');
        expect(Color.white.mix(Color.black, 1).toString()).toBe('#000000');
    });
});
