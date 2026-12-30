// #region Imports

import type { BookingDesignSettings } from '../settings/bookingDesignSettingsSchema.js';

// #endregion

/**
 * The look of a page together with its picture.
 *
 * @public
 */
export interface IBookingDesign {
    readonly settings: Readonly<BookingDesignSettings>;
    /** The complete address of the header picture. */
    readonly imageUrl: string | null;
}
