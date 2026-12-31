import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The booking page as a whole.
 *
 * @public
 */
export class BookingPageIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` is the number of the step, `{1}` the number of steps, `{2}` the name of the step. */
    public progress = 'Step {0} of {1}: {2}';
    public unavailableText = 'Come back later or simply give us a call.';
    public unavailableTitle = "You can't book an appointment here right now";

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
