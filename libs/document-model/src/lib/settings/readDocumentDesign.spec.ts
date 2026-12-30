// #region Imports

import { describe, expect, it } from 'vitest';
import { defaultDocumentDesign } from './defaultDocumentDesign.js';
import { readDocumentDesign } from './readDocumentDesign.js';

// #endregion

describe('readDocumentDesign', () => {
    it('keeps valid settings unchanged', () => {
        const stored = { ...defaultDocumentDesign, corners: 'round', secondColor: '#C2410C' };

        expect(readDocumentDesign(stored)).toEqual({ settings: stored, replacedFields: [] });
    });

    it('replaces only the settings it cannot read and names them', () => {
        const stored = { ...defaultDocumentDesign, design: 'unknown', headingFont: 'unknown', corners: 'round', showSteps: true };

        const { settings, replacedFields } = readDocumentDesign(stored);

        expect(settings).toEqual({ ...stored, design: defaultDocumentDesign.design, headingFont: defaultDocumentDesign.headingFont });
        expect([...replacedFields].sort()).toEqual(['design', 'headingFont']);
    });
});
