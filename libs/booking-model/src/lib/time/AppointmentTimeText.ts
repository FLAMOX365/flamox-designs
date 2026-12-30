const write = (value: string, locale: string, options: Intl.DateTimeFormatOptions): string => {
    const instant = new Date(value);
    return Number.isNaN(instant.getTime()) ? '' : new Intl.DateTimeFormat(locale, options).format(instant);
};

/**
 * Writes instants in the time zone of the location, never in the zone of the browser. A customer on holiday must see the hours that apply in the showroom.
 *
 * @public
 */
export const AppointmentTimeText = Object.freeze({
    /** Weekday, day and month in full, for example "Montag, 4. Januar". */
    day: (value: string, locale: string, timeZone?: string): string => write(value, locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone }),

    /** The weekday shortened, for places next to a time. */
    shortDay: (value: string, locale: string, timeZone?: string): string => write(value, locale, { weekday: 'short', day: 'numeric', month: 'long', timeZone }),

    /** Hour and minute. */
    clock: (value: string, locale: string, timeZone?: string): string => write(value, locale, { hour: '2-digit', minute: '2-digit', timeZone }),

    /** The hour of the day from 0 to 23, for grouping and for a clock face. */
    hour: (value: string, timeZone?: string): number => Number(write(value, 'en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone })),
});
