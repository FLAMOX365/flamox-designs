// #region Imports

import { designLookShape } from '@flamox365/design-model';
import { z } from 'zod';
import { bookingDesignChoices } from './bookingDesignChoices.js';
import { bookingDesignLimits } from './bookingDesignLimits.js';

// #endregion

const questionSchema = z
    .strictObject({
        question: z.string().trim().min(1).max(bookingDesignLimits.question),
        answer: z.string().trim().min(1).max(bookingDesignLimits.answer),
    })
    .meta({ id: 'BookingPageQuestion' });

/**
 * Validates the look of the booking pages of an organization. Empty texts and a missing color fall back to the standard texts and the brand color.
 *
 * The shared look consists of plain texts that are checked against the directory. A generated client therefore stays valid when a new design or choice arrives.
 *
 * @public
 */
export const bookingDesignSettingsSchema = z
    .strictObject({
        ...designLookShape,
        headline: z.string().trim().max(bookingDesignLimits.headline).nullable(),
        subline: z.string().trim().max(bookingDesignLimits.subline).nullable(),
        background: z.enum(bookingDesignChoices.backgrounds),
        imageId: z.uuid().nullable().meta({ description: 'Uploaded header picture; required for IMAGE.' }),
        showAdvisorPhoto: z.boolean(),
        showNextSlot: z.boolean(),
        showLogo: z.boolean(),
        showHowItWorks: z.boolean().meta({ description: 'Shows the three steps of a booking below the booking.' }),
        showRatings: z.boolean().meta({ description: 'Shows the average of the anonymous customer surveys and how many there are.' }),
        showQuotes: z.boolean().meta({ description: 'Shows comments customers allowed to show without a name.' }),
        quoteCount: z.number().int().min(1).max(bookingDesignLimits.quotes),
        showAwards: z.boolean().meta({ description: 'Shows up to three valid awards of the organization.' }),
        showQuestions: z.boolean().meta({ description: 'Shows the frequently asked questions; switched off they stay stored for later.' }),
        questions: z.array(questionSchema).max(bookingDesignLimits.questions),
        thanksText: z
            .string()
            .trim()
            .max(bookingDesignLimits.thanks)
            .nullable()
            .meta({ description: 'Own words on the confirmation after a booking; without them the standard text applies.' }),
        showProducts: z.boolean().meta({ description: 'Lets customers name a product when they open the page through its link or QR code.' }),
        showWebsiteProducts: z.boolean().meta({ description: 'Books along the products a visitor chose on the website of the organization.' }),
    })
    .meta({ id: 'BookingPageDesignSettings' });

/**
 * The look of the booking pages of an organization.
 *
 * @public
 */
export type BookingDesignSettings = z.output<typeof bookingDesignSettingsSchema>;
