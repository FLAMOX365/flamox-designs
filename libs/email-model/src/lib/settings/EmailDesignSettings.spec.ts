// #region Imports

import { designs, fonts } from '@flamox365/design-model';
import { describe, expect, it } from 'vitest';
import { defaultEmailDesign } from './defaultEmailDesign.js';
import { emailDesignSettingsSchema } from './EmailDesignSettings.js';

// #endregion

describe('emailDesignSettingsSchema', () => {
    it('accepts every design with every font of the directory', () => {
        for (const { id: design } of designs) {
            for (const { id: font } of fonts) {
                const settings = { ...defaultEmailDesign, design, headingFont: font, textFont: font };

                expect(emailDesignSettingsSchema.parse(settings)).toEqual(settings);
            }
        }
    });

    it.each([
        ['an unknown design', { design: 'unknown' }],
        ['an unknown font', { textFont: 'unknown' }],
        ['an inherited name instead of a design', { design: 'constructor' }],
        ['a color that is not written with six digits', { mainColor: 'red;}body{display:none' }],
        ['a setting that does not exist', { unknown: true }],
    ])('rejects %s', (_name, change) => {
        expect(emailDesignSettingsSchema.safeParse({ ...defaultEmailDesign, ...change }).success).toBe(false);
    });
});
