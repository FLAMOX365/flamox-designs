// #region Imports

import { AppointmentTimeText, type BookedAppointmentStatus, type BookingText, type IBookedAppointment } from '@flamox365/booking-model';
import type { IAppointmentConfirmation } from './IAppointmentConfirmation.js';

// #endregion

const badgeVariants: Readonly<Record<BookedAppointmentStatus, IAppointmentConfirmation['badgeVariant']>> = {
    REQUESTED: 'warning',
    CONFIRMED: 'success',
    COMPLETED: 'success',
    DECLINED: 'danger',
    CANCELLED: 'neutral',
    EXPIRED: 'neutral',
};

/**
 * Describes an appointment to its customer according to its state.
 *
 * @private
 * @param appointment - The appointment.
 * @param locale - The language in which day and time are written.
 * @param text - Writes the fixed texts.
 * @returns The texts and the position of the clock hands.
 */
export function describeAppointment(appointment: IBookedAppointment, locale: string, text: BookingText): IAppointmentConfirmation {
    const { startsAt, endsAt, timeZone, status } = appointment;
    const from = AppointmentTimeText.clock(startsAt, locale, timeZone);
    const [hours = 0, minutes = 0] = AppointmentTimeText.clock(startsAt, 'en-GB', timeZone).split(':').map(Number);
    return {
        title: text(`confirmation.${status}.title`),
        text: text(`confirmation.${status}.text`, appointment.advisor.name, appointment.email),
        day: AppointmentTimeText.day(startsAt, locale, timeZone),
        period: text('hours', from, AppointmentTimeText.clock(endsAt, locale, timeZone)),
        clock: text('confirmation.startsAt', from),
        clockValue: (hours % 12) + minutes / 60,
        badge: text(`status.${status}`),
        badgeVariant: badgeVariants[status],
    };
}
