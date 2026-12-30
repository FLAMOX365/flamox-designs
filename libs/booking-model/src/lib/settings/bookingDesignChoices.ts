/**
 * The choices of a booking page beside the shared look.
 *
 * @public
 */
export const bookingDesignChoices = Object.freeze({
    /** The surface behind headline and subline. */
    backgrounds: ['GRADIENT', 'SOLID', 'IMAGE'],
} as const);

/**
 * A surface behind the headline.
 *
 * @public
 */
export type BookingBackground = (typeof bookingDesignChoices.backgrounds)[number];
