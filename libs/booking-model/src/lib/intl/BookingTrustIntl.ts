import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The reviews and awards of the organization.
 *
 * @public
 */
export class BookingTrustIntl extends ElementIntlBase {
    // #region Fields

    public nextQuote = 'Next comment';
    public previousQuote = 'Previous comment';
    public quoteRating = 'Rating for this comment';
    public quotesSource = 'Comments from anonymous surveys, shown with the customers’ consent.';
    public quotesTitle = 'What our customers say';
    /** `{0}` is the average. */
    public rating = '{0} out of 5';
    /** `{0}` is the number of surveys. */
    public source = 'from {0} anonymous surveys among our customers';
    public title = 'Why people choose us';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
