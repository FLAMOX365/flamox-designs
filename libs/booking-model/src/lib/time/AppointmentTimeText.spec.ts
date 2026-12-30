// #region Imports

import { describe, expect, it } from 'vitest';
import { AppointmentTimeText } from './AppointmentTimeText.js';

// #endregion

describe('AppointmentTimeText', () => {
    it('writes the hours of the location, not of the reader', () => {
        const startsAt = '2026-07-06T22:30:00.000Z';

        expect(AppointmentTimeText.clock(startsAt, 'de-DE', 'Europe/Berlin')).toBe('00:30');
        expect(AppointmentTimeText.hour(startsAt, 'Europe/Berlin')).toBe(0);
        expect(AppointmentTimeText.day(startsAt, 'de-DE', 'Europe/Berlin')).toBe('Dienstag, 7. Juli');
    });

    it('writes nothing for an unreadable instant', () => {
        expect(AppointmentTimeText.clock('', 'de-DE')).toBe('');
    });
});
