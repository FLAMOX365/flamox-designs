// #region Imports

import { describe, expect, it } from 'vitest';
import { defaultEmailDesign } from './defaultEmailDesign.js';
import { readEmailDesign } from './readEmailDesign.js';

// #endregion

describe('readEmailDesign', () => {
    it('keeps valid settings unchanged', () => {
        const stored = { ...defaultEmailDesign, corners: 'round', secondColor: '#C2410C' };

        expect(readEmailDesign(stored)).toEqual({ settings: stored, replacedFields: [] });
    });

    it('replaces only the settings it cannot read and names them', () => {
        const stored = { ...defaultEmailDesign, design: 'unknown', mainColor: 'red', corners: 'round', showSteps: true };

        expect(readEmailDesign(stored)).toEqual({
            settings: { ...stored, design: defaultEmailDesign.design, mainColor: null },
            replacedFields: ['design', 'mainColor'],
        });
    });

    it('fills a missing setting with its default and drops one that does not exist', () => {
        const stored = { ...defaultEmailDesign, spacing: undefined, unknown: true };

        expect(readEmailDesign(stored)).toEqual({ settings: defaultEmailDesign, replacedFields: [] });
    });

    it.each([null, undefined, 'text', 7])('replaces every setting of %s', (stored) => {
        const { settings, replacedFields } = readEmailDesign(stored);

        expect(settings).toEqual(defaultEmailDesign);
        expect([...replacedFields].sort()).toEqual(Object.keys(defaultEmailDesign).sort());
    });
});
