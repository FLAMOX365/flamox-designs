// #region Imports

import { describe, expect, it } from 'vitest';
import { BookingIntl } from '../intl/BookingIntl.js';
import { defaultBookingDesign } from '../settings/defaultBookingDesign.js';
import { createBookingSample } from './createBookingSample.js';

// #endregion

const design = { settings: defaultBookingDesign, imageUrl: null };
const brand = { name: 'Demo', logoUrl: null, primaryColor: '#0a5c36' };
const thursday = new Date('2026-12-31T09:00:00.000Z');

describe('createBookingSample', () => {
    it('offers free times on working days after today only', () => {
        const { days } = createBookingSample(design, brand, 'en', new BookingIntl(), 'time', thursday);

        expect(days[0]?.day).toBe('2027-01-01');
        expect(days.every(({ day, startsAt }) => ![0, 6].includes(new Date(day).getUTCDay()) && startsAt.length > 0)).toBe(true);
    });

    it('confirms the first free time on the last page', () => {
        const page = createBookingSample(design, brand, 'en', new BookingIntl(), 'booked', thursday);

        expect(page.state).toBe('booked');
        expect(page.booked?.startsAt).toBe(page.days[0]?.startsAt[0]);
    });
});
