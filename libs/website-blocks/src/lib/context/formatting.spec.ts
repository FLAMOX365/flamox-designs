// #region Imports

import { describe, expect, it } from 'vitest';
import { initials, productKind } from './formatting.js';

// #endregion

describe('productKind', () => {
    it('leaves out a kind that says nothing', () => {
        expect(productKind({ manufacturer: 'Nordglut', categoryName: 'Kaminofen' })).toBe('Nordglut, Kaminofen');
        expect(productKind({ manufacturer: 'Nordglut', categoryName: '' })).toBe('Nordglut');
    });
});

describe('initials', () => {
    it.each([
        ['Ada Berg', 'AB'],
        ['ada  von der heide ', 'AH'],
        ['Ada', 'A'],
        ['', ''],
    ])('shortens "%s" to "%s"', (name, expected) => {
        expect(initials(name)).toBe(expected);
    });
});
