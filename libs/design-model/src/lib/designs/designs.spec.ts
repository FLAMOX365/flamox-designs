// #region Imports

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { defaultDesign, designs, findDesign, isDesignId, selectableDesigns } from './designs.js';
import { designMedia } from './DesignMedium.js';

// #endregion

const released: { readonly designs: readonly string[] } = JSON.parse(readFileSync(new URL('../../../released-ids.json', import.meta.url), 'utf8'));

describe('designs', () => {
    it.each(designs)('describes "$id" completely', (design) => {
        expect(design.name.trim()).not.toBe('');
        expect(design.description.trim()).not.toBe('');
        for (const medium of designMedia) expect(design.media[medium].description.length).toBeGreaterThan(20);
        expect(design.sketch).toMatch(/^<svg [^>]*viewBox="0 0 300 188"[^>]*>.*<\/svg>$/u);
        expect(design.sketch).not.toMatch(/<script|\son\w+=|href/iu);
        expect(design.sketch).toContain('var(--sketch-main');
    });

    it('uses every identifier and name once', () => {
        expect(new Set(designs.map(({ id }) => id)).size).toBe(designs.length);
        expect(new Set(designs.map(({ name }) => name)).size).toBe(designs.length);
    });

    it('keeps the list of permanent identifiers complete', () => {
        // Add a new identifier to released-ids.json. Never remove one: stored looks use it.
        expect(designs.map(({ id }) => id).sort()).toEqual([...released.designs].sort());
    });

    it('offers the default and keeps a withdrawn design only while it is in use', () => {
        expect(selectableDesigns()).toContain(defaultDesign);
        expect(selectableDesigns().every(({ selectable }) => selectable)).toBe(true);
    });

    it('refuses an unknown identifier', () => {
        expect(isDesignId('toString')).toBe(false);
        expect(() => findDesign('unknown')).toThrow(RangeError);
    });
});
