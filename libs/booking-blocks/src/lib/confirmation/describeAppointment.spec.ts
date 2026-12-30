// #region Imports

import type { BookingText, IBookedAppointment } from '@flamox365/booking-model';
import { describe, expect, it } from 'vitest';
import { describeAppointment } from './describeAppointment.js';

// #endregion

const appointment: IBookedAppointment = {
    status: 'REQUESTED',
    topic: 'Advice',
    advisor: { id: 1, name: 'Advisor', role: null, avatarUrl: null },
    startsAt: '2026-07-06T13:30:00.000Z',
    endsAt: '2026-07-06T14:15:00.000Z',
    timeZone: 'Europe/Berlin',
    email: 'customer@example.test',
    address: null,
    phone: null,
    preparation: [],
    canChange: true,
    canReschedule: true,
    hasRoute: false,
};

/** Shows the name of a text and its values instead of a translation. */
const text: BookingText = (key, ...values) => [key, ...values].join(' ');

describe('describeAppointment', () => {
    it('names the hours of the location and turns the clock hands to them', () => {
        const confirmation = describeAppointment(appointment, 'de-DE', text);

        expect(confirmation.day).toBe('Montag, 6. Juli');
        expect(confirmation.period).toContain('15:30');
        expect(confirmation.period).toContain('16:15');
        expect(confirmation.clockValue).toBe(3.5);
    });

    it('never presents a request as an agreed appointment', () => {
        expect(describeAppointment(appointment, 'de-DE', text).badgeVariant).toBe('warning');
        expect(describeAppointment({ ...appointment, status: 'CONFIRMED' }, 'de-DE', text).badgeVariant).toBe('success');
    });
});
