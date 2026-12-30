// #region Imports

import type { IBookingAdvisor } from './IBookingAdvisor.js';

// #endregion

/**
 * The state of an appointment.
 *
 * @public
 */
export type BookedAppointmentStatus = 'REQUESTED' | 'CONFIRMED' | 'COMPLETED' | 'DECLINED' | 'CANCELLED' | 'EXPIRED';

/**
 * An appointment as its customer sees it.
 *
 * @public
 */
export interface IBookedAppointment {
    readonly status: BookedAppointmentStatus;
    readonly topic: string;
    readonly advisor: IBookingAdvisor;
    readonly startsAt: string;
    readonly endsAt: string;
    readonly timeZone: string;
    /** The address the confirmation goes to. */
    readonly email: string;
    /** The complete address of the appointment; without one it takes place at the customer. */
    readonly address: string | null;
    /** The phone number of the location. */
    readonly phone: string | null;
    /** What the customer should bring along. */
    readonly preparation: readonly string[];
    /** Whether the customer may still cancel it online. */
    readonly canChange: boolean;
    /** Whether the customer may still move it online. */
    readonly canReschedule: boolean;
    /** Whether directions to the location exist. */
    readonly hasRoute: boolean;
}
