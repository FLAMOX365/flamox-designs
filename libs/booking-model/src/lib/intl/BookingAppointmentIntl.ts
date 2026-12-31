import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * When and where an appointment takes place.
 *
 * @public
 */
export class BookingAppointmentIntl extends ElementIntlBase {
    // #region Fields

    public summary = 'Your appointment at a glance';
    /** `{0}` is the start, `{1}` the end. */
    public hours = '{0} to {1}';
    /** `{0}` is the day, `{1}` the start, `{2}` the end. */
    public period = '{0}, {1} to {2}';
    public atCustomer = 'At your home';
    /** `{0}` is the day, `{1}` the time. */
    public dayAndTime = '{0}, {1}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
