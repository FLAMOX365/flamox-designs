// #region Imports

import { describe, expect, it } from 'vitest';
import { defaultDesignLook } from './defaultDesignLook.js';
import { designLookShape } from './designLookShape.js';
import { readDesignSettings } from './readDesignSettings.js';

// #endregion

describe('readDesignSettings', () => {
    it('keeps every readable setting and replaces only the unreadable one', () => {
        const stored = { ...defaultDesignLook, design: 'unknown', corners: 'round', ground: 'warm' };

        const reading = readDesignSettings(designLookShape, defaultDesignLook, stored);

        expect(reading.settings).toEqual({ ...defaultDesignLook, corners: 'round', ground: 'warm' });
        expect(reading.replacedFields).toEqual(['design']);
    });

    it('gives a setting that did not exist yet its default without reporting it', () => {
        const reading = readDesignSettings(designLookShape, defaultDesignLook, { corners: 'square' });

        expect(reading).toEqual({ settings: { ...defaultDesignLook, corners: 'square' }, replacedFields: [] });
    });

    it('reports everything when nothing readable was stored', () => {
        const reading = readDesignSettings(designLookShape, defaultDesignLook, null);

        expect(reading.settings).toEqual(defaultDesignLook);
        expect(reading.replacedFields).toEqual(Object.keys(designLookShape));
    });
});
