import { describe, expect, it } from 'vitest';
import { shortList } from './shortList.js';

describe('shortList', () => {
    it('shows everything as long as the button would save no room', () => {
        expect(shortList(8, 6)).toEqual({ isLong: false, names: false });
    });

    it('begins a long list with its first entries', () => {
        expect(shortList(9, 6)).toEqual({ isLong: true, names: 'is-short shows-6' });
    });
});
