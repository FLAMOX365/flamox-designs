import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The confirmation of an appointment.
 *
 * @public
 */
export class BookingConfirmationIntl extends ElementIntlBase {
    // #region Fields

    public changeHint = 'Something came up? Use the link in the email to move or cancel the appointment.';
    public day = 'Day';
    public preparation = 'What to bring';
    /** `{0}` is the time. */
    public startsAt = 'Starts at {0}';
    public time = 'Time';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
