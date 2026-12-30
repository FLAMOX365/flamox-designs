// #region Imports

import type { BookingTextKey } from './bookingTextKeys.js';

// #endregion

/**
 * Writes a fixed text in the language of the visitor. The application provides it.
 *
 * @public
 */
export type BookingText = (key: BookingTextKey, ...values: readonly (string | number)[]) => string;
