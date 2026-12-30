/**
 * The free starts of one calendar day.
 *
 * @public
 */
export interface IBookingDay {
    /** The calendar day as `YYYY-MM-DD` in the time zone of the location. */
    readonly day: string;
    /** The instants at which an appointment can start. */
    readonly startsAt: readonly string[];
}
