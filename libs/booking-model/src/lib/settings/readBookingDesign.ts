// #region Imports

import { type IDesignSettingsReading, readDesignSettings } from '@flamox365/design-model';
import { type BookingDesignSettings, bookingDesignSettingsSchema } from './bookingDesignSettingsSchema.js';
import { defaultBookingDesign } from './defaultBookingDesign.js';

// #endregion

/**
 * Reads settings that another version of the package may have written.
 *
 * @public
 * @param stored - The stored value.
 * @returns The settings and the names of those that had to be replaced by their default.
 */
export function readBookingDesign(stored: unknown): IDesignSettingsReading<BookingDesignSettings> {
    return readDesignSettings(bookingDesignSettingsSchema.shape, defaultBookingDesign, stored);
}
