// #region Imports

import type { DesignId } from '@flamox365/design-model';

// #endregion

/**
 * What a design decides about the booking page beyond its style sheet.
 *
 * @private
 */
export interface IBookingLayout {
    /** Whether the booking lies on a card or directly on the page. */
    readonly surface: 'card' | 'plain';
    /** Up to this many topics stay open side by side; more of them become a list. */
    readonly openTopics: number;
    /** Whether the headline stands on the main color beside the picture instead of on the picture or the page. */
    readonly hasTextOnMain?: true;
    /** Whether the texts of the head stand in the middle. */
    readonly hasCenteredHead?: true;
}

/**
 * The booking page of every design. The compiler finds a design without an entry, a test finds one without a style sheet.
 *
 * @private
 */
export const bookingDesigns: Readonly<Record<DesignId, IBookingLayout>> = Object.freeze({
    stage: { surface: 'card', openTopics: 4 },
    split: { surface: 'plain', openTopics: 4, hasTextOnMain: true },
    focus: { surface: 'plain', openTopics: 4, hasCenteredHead: true },
    magazine: { surface: 'plain', openTopics: 4 },
    article: { surface: 'plain', openTopics: 12 },
    compact: { surface: 'card', openTopics: 6 },
    classic: { surface: 'plain', openTopics: 4 },
});
