// #region Imports

import { describe, expect, it } from 'vitest';
import { calendarDay } from './calendarDay.js';

// #endregion

describe('calendarDay', () => {
    it('counts over the end of a year and over the change to summer time', () => {
        expect(calendarDay.add('2026-12-30', 3)).toBe('2027-01-02');
        expect(calendarDay.add('2027-03-27', 2)).toBe('2027-03-29');
        expect(calendarDay.between('2027-03-20', '2027-04-03')).toBe(14);
    });

    it('keeps the day on the way through a calendar control', () => {
        const date = calendarDay.toLocalDate('2027-03-28');

        expect(date && calendarDay.fromLocalDate(date)).toBe('2027-03-28');
        expect(calendarDay.toLocalDate(undefined)).toBeNull();
    });
});
