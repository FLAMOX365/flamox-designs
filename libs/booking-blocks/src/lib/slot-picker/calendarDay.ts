const dayLength = 86_400_000;
const parts = (day: string): readonly [year: number, month: number, date: number] => {
    const [year, month, date] = day.split('-').map(Number);
    return [year ?? 1970, (month ?? 1) - 1, date ?? 1];
};
const write = (year: number, month: number, date: number): string => `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;

/**
 * Calculates with calendar days written as `YYYY-MM-DD`. No time zone can shift a result.
 *
 * @private
 */
export const calendarDay = Object.freeze({
    /** Midday of the day in UTC, so that formatting it never slips to a neighbouring day. */
    toInstant: (day: string): Date => new Date(Date.UTC(...parts(day), 12)),

    /** The day `count` days later. */
    add: (day: string, count: number): string => {
        const next = new Date(calendarDay.toInstant(day).getTime() + count * dayLength);
        return write(next.getUTCFullYear(), next.getUTCMonth(), next.getUTCDate());
    },

    /** The number of days between two days; zero while one of them is unknown. */
    between: (from: string | undefined, to: string | undefined): number =>
        from && to ? Math.round((calendarDay.toInstant(to).getTime() - calendarDay.toInstant(from).getTime()) / dayLength) : 0,

    /** Midnight of the day on this device, as a calendar control expects it. */
    toLocalDate: (day: string | undefined): Date | null => (day ? new Date(...parts(day)) : null),

    /** The day a calendar control names. */
    fromLocalDate: (date: Date): string => write(date.getFullYear(), date.getMonth(), date.getDate()),
});
