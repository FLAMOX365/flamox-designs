// #region Imports

import { describe, expect, it } from 'vitest';
import { defaultEmailDesign } from './defaultEmailDesign.js';
import { normalizeEmailDesign } from './normalizeEmailDesign.js';

// #endregion

const imageId = '11111111-1111-4111-8111-111111111111';

describe('normalizeEmailDesign', () => {
    it('keeps a picture only while it is switched on and exists', () => {
        const shown = normalizeEmailDesign({ ...defaultEmailDesign, showImage: true, imageId });
        const switchedOff = normalizeEmailDesign({ ...defaultEmailDesign, showImage: false, imageId });
        const missing = normalizeEmailDesign({ ...defaultEmailDesign, showImage: true, imageId: null });

        expect(shown).toMatchObject({ showImage: true, imageId });
        expect(switchedOff).toMatchObject({ showImage: false, imageId: null });
        expect(missing).toMatchObject({ showImage: false, imageId: null });
    });

    it('stores the same colors in the same form', () => {
        const lower = normalizeEmailDesign({ ...defaultEmailDesign, mainColor: '#0b5d3b', secondColor: '#c2410c' });
        const upper = normalizeEmailDesign({ ...defaultEmailDesign, mainColor: '#0B5D3B', secondColor: '#C2410C' });

        expect(lower).toEqual(upper);
    });
});
