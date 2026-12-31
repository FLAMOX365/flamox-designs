import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The steps of a booking. `{0}` is the number of the step.
 *
 * @public
 */
export class BookingHowItWorksIntl extends ElementIntlBase {
    // #region Fields

    public chooseText = 'Choose what it’s about and when it suits you.';
    public chooseTitle = '{0}. Pick a topic and time';
    public confirmText = 'You’ll get an email with all the details. Use its link to move or cancel the appointment.';
    public confirmTitle = '{0}. Get your confirmation';
    public contactText = 'Tell us how we can reach you.';
    public contactTitle = '{0}. Add your details';
    public title = 'How it works';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
