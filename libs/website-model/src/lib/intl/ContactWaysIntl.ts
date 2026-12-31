import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The ways to reach the organization.
 *
 * @public
 */
export class ContactWaysIntl extends ElementIntlBase {
    // #region Fields

    public phone = 'Phone';
    public booking = 'Appointment';
    public bookOnline = 'Book online';
    public book = 'Book an appointment';
    public makeAppointment = 'Make an appointment';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
