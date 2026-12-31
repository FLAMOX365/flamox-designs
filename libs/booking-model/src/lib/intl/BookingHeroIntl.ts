import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The head of a booking page.
 *
 * @public
 */
export class BookingHeroIntl extends ElementIntlBase {
    // #region Fields

    public locationText = "Pick a topic and a time. We'll take care of the rest.";
    public locationTitle = "Drop by. Let's talk about your fire.";
    public personalText = "Pick what it's about and when it suits you.";
    /** `{0}` is the person. */
    public personalTitle = 'Your appointment with {0}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
