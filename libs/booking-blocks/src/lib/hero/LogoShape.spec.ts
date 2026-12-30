// #region Imports

import { describe, expect, it } from 'vitest';
import { LogoShape } from './LogoShape.js';

// #endregion

function pixels(visible: number, transparent: number): number[] {
    return [...Array.from({ length: visible }, () => [191, 24, 24, 255]), ...Array.from({ length: transparent }, () => [0, 0, 0, 0])].flat();
}

describe('LogoShape', () => {
    it('tints lettering on a transparent background', () => {
        expect(LogoShape.isOutline(pixels(3, 7))).toBe(true);
    });

    it('keeps the colours of a logo with a filled background', () => {
        expect(LogoShape.isOutline(pixels(10, 0))).toBe(false);
        expect(LogoShape.isOutline(pixels(8, 2))).toBe(false);
    });

    it('does not tint an empty picture', () => {
        expect(LogoShape.isOutline(pixels(0, 10))).toBe(false);
    });
});
