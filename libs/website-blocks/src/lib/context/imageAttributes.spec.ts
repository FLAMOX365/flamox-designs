// #region Imports

import { describe, expect, it } from 'vitest';
import { imageAttributes, previewStyle } from './imageAttributes.js';

// #endregion

const image = { src: '/ofen-1600.webp', srcset: '/ofen-640.webp 640w, /ofen-1600.webp 1600w', alt: 'Ofen' };

describe('imageAttributes', () => {
    it('tells the browser how much space the image gets', () => {
        const sizes = (['page', 'half', 'card', 'tile'] as const).map((space) => imageAttributes(image, { space }).sizes);
        expect(new Set(sizes).size).toBe(4);
        expect(imageAttributes(image, { eager: true }).sizes).toBe(imageAttributes(image, { space: 'page' }).sizes);
    });

    it('names no space for an image with a single file', () => {
        expect(imageAttributes({ src: '/ofen.webp', alt: 'Ofen' }, { space: 'tile' }).sizes).toBeUndefined();
    });

    it('stands in for a missing picture with a drawing that nobody has to read out', () => {
        const { src, alt } = imageAttributes({ src: '', alt: 'Ofen' }, { eager: true });
        expect(src).toMatch(/^data:image\/svg\+xml,/u);
        expect(alt).toBe('');
    });
});

describe('previewStyle', () => {
    it('uses the smallest file until the large one is there', () => {
        expect(previewStyle(image)).toBe('background-image: url("/ofen-640.webp")');
        expect(previewStyle({ src: '/ofen.webp', alt: 'Ofen' })).toBeUndefined();
    });
});
