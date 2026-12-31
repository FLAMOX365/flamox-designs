import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The area with rating and comment.
 *
 * @public
 */
export class EmailReputationIntl extends ElementIntlBase {
    // #region Fields

    public title = 'What our customers say';
    /** `{0}` is the average. */
    public rating = '{0} out of 5';
    /** `{0}` is the number of answers. */
    public ratingCount = 'from {0} ratings';
    /** The comment in the quotation marks of the language. `{0}` is the comment. */
    public quote = '“{0}”';
    /** Where the comment comes from. */
    public quoteSource = 'From our customer survey';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
