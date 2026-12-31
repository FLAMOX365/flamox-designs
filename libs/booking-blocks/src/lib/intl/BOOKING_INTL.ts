// #region Imports

import { InjectionToken, signal, type Signal } from '@angular/core';
import { BookingIntl } from '@flamox365/booking-model';

// #endregion

/**
 * The labels of the booking pages. An application provides them with its translations; without a provider they are English.
 *
 * @remarks A new value of the signal changes every label, for example after a change of the language.
 *
 * @public
 */
export const BOOKING_INTL = new InjectionToken<Signal<BookingIntl>>('BOOKING_INTL', {
    providedIn: 'root',
    factory: () => signal(new BookingIntl()).asReadonly(),
});
