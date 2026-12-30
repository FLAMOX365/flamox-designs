// #region Imports

import { defaultEmailDesign, type EmailDesignSettings } from '@flamox365/email-model';
import { describe, expect, it } from 'vitest';
import { hashEmailDesign } from './hashEmailDesign.js';

// #endregion

describe('hashEmailDesign', () => {
    it('depends on the settings, not on the order they are stored in', () => {
        const reversed = Object.fromEntries(Object.entries(defaultEmailDesign).reverse()) as EmailDesignSettings;

        expect(hashEmailDesign(reversed)).toBe(hashEmailDesign(defaultEmailDesign));
        expect(hashEmailDesign({ ...defaultEmailDesign, corners: 'round' })).not.toBe(hashEmailDesign(defaultEmailDesign));
    });
});
