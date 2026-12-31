// #region Imports

import { AppointmentTimeText, type BookedAppointmentStatus, type BookingIntl, type IBookedAppointment } from '@flamox365/booking-model';
import { formatLabel } from '@flamox365/design-model';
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
 * @param intl - The labels of the booking pages.
 * @returns The texts and the position of the clock hands.
 */
export function describeAppointment(appointment: IBookedAppointment, locale: string, intl: BookingIntl): IAppointmentConfirmation {
    const { startsAt, endsAt, timeZone, status } = appointment;
    const from = AppointmentTimeText.clock(startsAt, locale, timeZone);
    const [hours = 0, minutes = 0] = AppointmentTimeText.clock(startsAt, 'en-GB', timeZone).split(':').map(Number);
    return {
        title: intl.confirmationTitle[status],
        text: formatLabel(intl.confirmationText[status], appointment.advisor.name, appointment.email),
        day: AppointmentTimeText.day(startsAt, locale, timeZone),
        period: formatLabel(intl.appointment.hours, from, AppointmentTimeText.clock(endsAt, locale, timeZone)),
        clock: formatLabel(intl.confirmation.startsAt, from),
        clockValue: (hours % 12) + minutes / 60,
        badge: intl.status[status],
        badgeVariant: badgeVariants[status],
    };
}
