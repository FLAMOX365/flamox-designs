// #region Imports

import type { IBookedAppointment } from './IBookedAppointment.js';
import type { BookingSlotsState } from './IBookingPage.js';
import type { IBookingBrand } from './IBookingBrand.js';
import type { IBookingDay } from './IBookingDay.js';

// #endregion

/**
 * The state of the page of one appointment.
 *
 * @public
 */
export type AppointmentPageState = 'loading' | 'unavailable' | 'overview' | 'reschedule';

/**
 * Everything the page shows on which a customer moves or cancels an appointment.
 *
 * @public
 */
export interface IAppointmentPage {
    readonly state: AppointmentPageState;
    readonly brand: IBookingBrand | null;
    /** The language of the visitor, for example `de-DE`. */
    readonly locale: string;
    readonly appointment: IBookedAppointment | null;
    readonly slots: BookingSlotsState;
    readonly days: readonly IBookingDay[];
    readonly isSaving: boolean;
    /** Whether the customer just moved the appointment. */
    readonly hasMoved: boolean;
    /** The message about a failed change, in the language of the visitor. */
    readonly error: string;
}
