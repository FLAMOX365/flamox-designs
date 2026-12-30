/**
 * The limits of the look of a booking page. Editors and validation share them.
 *
 * @public
 */
export const bookingDesignLimits = Object.freeze({
    headline: 120,
    subline: 240,
    questions: 6,
    question: 160,
    answer: 600,
    thanks: 400,
    quotes: 12,
} as const);
