import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * What happens next, by the state of the appointment. `{0}` is the person, `{1}` the email address.
 *
 * @public
 */
export class BookingConfirmationTextIntl extends ElementIntlBase {
    // #region Fields

    public CANCELLED = 'The appointment with {0} will not take place.';
    public COMPLETED = '{0} enjoyed talking with you.';
    public CONFIRMED = "{0} is looking forward to seeing you. We're sending the confirmation to {1}.";
    public DECLINED = "Unfortunately this time doesn't work. Feel free to book another one.";
    public EXPIRED = "Your request wasn't answered in time. We're sorry – please book a new appointment.";
    public REQUESTED = '{0} will take a quick look and get back to you. The answer will go to {1}.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
