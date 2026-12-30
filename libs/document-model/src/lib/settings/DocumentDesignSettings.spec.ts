// #region Imports

import { designs, fonts, shippedFonts } from '@flamox365/design-model';
import { describe, expect, it } from 'vitest';
import { defaultDocumentDesign } from './defaultDocumentDesign.js';
import { documentDesignSettingsSchema } from './DocumentDesignSettings.js';

// #endregion

describe('documentDesignSettingsSchema', () => {
    it('accepts every design with every font that ships with the packages', () => {
        for (const { id: design } of designs) {
            for (const { id: font } of shippedFonts) {
                const settings = { ...defaultDocumentDesign, design, headingFont: font, textFont: font };

                expect(documentDesignSettingsSchema.parse(settings)).toEqual(settings);
            }
        }
    });

    it('rejects a font that only exists on the device of a reader', () => {
        for (const { id: font } of fonts.filter(({ system }) => system)) {
            expect(documentDesignSettingsSchema.safeParse({ ...defaultDocumentDesign, headingFont: font }).success).toBe(false);
            expect(documentDesignSettingsSchema.safeParse({ ...defaultDocumentDesign, textFont: font }).success).toBe(false);
        }
    });

    it.each([
        ['an unknown design', { design: 'unknown' }],
        ['an unknown font', { textFont: 'unknown' }],
        ['an inherited name instead of a design', { design: 'constructor' }],
        ['a color that is not written with six digits', { secondColor: '#fff' }],
        ['a choice between light and dark, because a page is always light', { appearance: 'dark' }],
        ['a setting that does not exist', { unknown: true }],
    ])('rejects %s', (_name, change) => {
        expect(documentDesignSettingsSchema.safeParse({ ...defaultDocumentDesign, ...change }).success).toBe(false);
    });
});
