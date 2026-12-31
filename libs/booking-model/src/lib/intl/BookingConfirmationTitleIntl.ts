import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * What the confirmation says first, by the state of the appointment.
 *
 * @public
 */
export class BookingConfirmationTitleIntl extends ElementIntlBase {
    // #region Fields

    public CANCELLED = 'Your appointment is cancelled';
    public COMPLETED = 'It was good to see you';
    public CONFIRMED = 'Your appointment is set';
    public DECLINED = "This appointment won't work out";
    public EXPIRED = 'This request has expired';
    public REQUESTED = "We've got your request";

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
