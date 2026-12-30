// #region Imports

import { designs, fonts } from '@flamox365/design-model';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { bookingDesignSettingsSchema } from './bookingDesignSettingsSchema.js';
import { defaultBookingDesign } from './defaultBookingDesign.js';
import { normalizeBookingDesign } from './normalizeBookingDesign.js';

// #endregion

describe('bookingDesignSettingsSchema', () => {
    it('accepts every design and every font of the directory', () => {
        const candidates = [...designs.map(({ id }) => ({ design: id })), ...fonts.map(({ id }) => ({ headingFont: id, textFont: id }))];

        const results = candidates.map((change) => bookingDesignSettingsSchema.safeParse({ ...defaultBookingDesign, ...change }).success);

        expect(results).not.toContain(false);
    });

    it('rejects a design and a font that nobody can draw', () => {
        expect(bookingDesignSettingsSchema.safeParse({ ...defaultBookingDesign, design: 'STAGE' }).success).toBe(false);
        expect(bookingDesignSettingsSchema.safeParse({ ...defaultBookingDesign, textFont: 'comic' }).success).toBe(false);
    });

    it('describes design and font as plain text, so a new design never changes a generated client', () => {
        const { design, textFont } = bookingDesignSettingsSchema.shape;

        expect(z.toJSONSchema(design)).toMatchObject({ type: 'string' });
        expect(z.toJSONSchema(design)).not.toHaveProperty('enum');
        expect(z.toJSONSchema(textFont)).not.toHaveProperty('enum');
    });

    it('stores blank texts as the standard text and drops a picture that is not shown', () => {
        const settings = normalizeBookingDesign({
            ...defaultBookingDesign,
            headline: '  ',
            thanksText: ' ',
            mainColor: '#c2410c',
            imageId: '3f0e6f0e-5f0b-4c6d-9a57-0d8a3c9f1b11',
            questions: [{ question: ' Does it cost anything? ', answer: ' No. ' }],
        });

        expect(settings).toMatchObject({
            headline: null,
            thanksText: null,
            mainColor: '#C2410C',
            imageId: null,
            questions: [{ question: 'Does it cost anything?', answer: 'No.' }],
        });
    });
});
