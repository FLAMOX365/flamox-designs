// #region Imports

import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { designMedia } from '../designs/DesignMedium.js';
import { describeDesignChoices } from './describeDesignChoices.js';
import { designLookShape } from './designLookShape.js';
import { designSuggestionShape } from './designSuggestionShape.js';

// #endregion

describe('designSuggestionShape', () => {
    it('answers every property of the shared look', () => {
        expect(Object.keys(designSuggestionShape)).toEqual(Object.keys(designLookShape));
    });

    it('offers an assistant only choices the stored settings accept and the directory describes', () => {
        const { mainColor: _main, secondColor: _second, ...options } = designSuggestionShape;

        for (const medium of designMedia) {
            const choices = describeDesignChoices(medium);
            for (const [property, schema] of Object.entries(options)) {
                const stored: z.ZodType = designLookShape[property as keyof typeof options];
                const described = choices[property.endsWith('Font') ? 'fonts' : property];

                expect(Object.keys(described ?? {})).toEqual(schema.options.filter((id) => described?.[id]));
                expect(schema.options.every((id) => stored.safeParse(id).success)).toBe(true);
            }
        }
    });
});
