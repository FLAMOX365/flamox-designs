// #region Imports

import { describe, expect, it } from 'vitest';
import { defaultDocumentDesign } from './defaultDocumentDesign.js';
import { normalizeDocumentDesign } from './normalizeDocumentDesign.js';

// #endregion

const imageId = '11111111-1111-4111-8111-111111111111';

describe('normalizeDocumentDesign', () => {
    it('keeps a picture and its use on invoices only while it is switched on and exists', () => {
        const chosen = { ...defaultDocumentDesign, showImage: true, imageId, imageOnInvoices: true };

        const shown = normalizeDocumentDesign(chosen);
        const switchedOff = normalizeDocumentDesign({ ...chosen, showImage: false });
        const missing = normalizeDocumentDesign({ ...chosen, imageId: null });

        expect(shown).toEqual(chosen);
        expect(switchedOff).toEqual(defaultDocumentDesign);
        expect(missing).toEqual(defaultDocumentDesign);
    });

    it('stores the same colors in the same form', () => {
        const lower = normalizeDocumentDesign({ ...defaultDocumentDesign, mainColor: '#0b5d3b', secondColor: '#e07a1f' });
        const upper = normalizeDocumentDesign({ ...defaultDocumentDesign, mainColor: '#0B5D3B', secondColor: '#E07A1F' });

        expect(lower).toEqual(upper);
    });
});
