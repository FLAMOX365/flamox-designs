// #region Imports

import { defaultDesignLook } from '@flamox365/design-model';
import type { BookingDesignSettings } from './bookingDesignSettingsSchema.js';

// #endregion

/**
 * The look of a booking page that was never designed.
 *
 * @public
 */
export const defaultBookingDesign: Readonly<BookingDesignSettings> = Object.freeze({
    ...defaultDesignLook,
    appearance: 'system',
    headline: null,
    subline: null,
    background: 'GRADIENT',
    imageId: null,
    showAdvisorPhoto: true,
    showNextSlot: true,
    showLogo: true,
    showHowItWorks: false,
    showRatings: false,
    showQuotes: false,
    quoteCount: 8,
    showAwards: false,
    showQuestions: false,
    questions: [],
    thanksText: null,
    showProducts: false,
    showWebsiteProducts: true,
});
