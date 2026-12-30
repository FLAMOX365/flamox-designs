// #region Imports

import type { BookingDesignSettings } from './bookingDesignSettingsSchema.js';

// #endregion

/**
 * Brings settings into the form in which they are stored. A blank text means the standard text, a picture only counts while the picture background is chosen.
 *
 * @public
 * @param settings - Valid settings.
 * @returns The settings to store.
 */
export function normalizeBookingDesign(settings: BookingDesignSettings): BookingDesignSettings {
    return {
        ...settings,
        headline: settings.headline?.trim() || null,
        subline: settings.subline?.trim() || null,
        mainColor: settings.mainColor?.toUpperCase() ?? null,
        secondColor: settings.secondColor?.toUpperCase() ?? null,
        imageId: settings.background === 'IMAGE' ? settings.imageId : null,
        questions: settings.questions.map(({ question, answer }) => ({ question: question.trim(), answer: answer.trim() })),
        thanksText: settings.thanksText?.trim() || null,
    };
}
