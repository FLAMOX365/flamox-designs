import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The state of an appointment.
 *
 * @public
 */
export class BookingStatusIntl extends ElementIntlBase {
    // #region Fields

    public CANCELLED = 'Cancelled';
    public COMPLETED = 'Took place';
    public CONFIRMED = 'Confirmed';
    public DECLINED = 'Declined';
    public EXPIRED = 'Expired';
    public REQUESTED = 'Requested';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
