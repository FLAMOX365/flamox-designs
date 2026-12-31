import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The area with rating and comment.
 *
 * @public
 */
export class DocumentReputationIntl extends ElementIntlBase {
    // #region Fields

    public title = 'What our customers say';
    /** The words of a customer in the quotation marks of the language. `{0}` stands for the words. */
    public quote = '“{0}”';
    /** `{0}` is the average. */
    public rating = '{0} out of 5';
    /** `{0}` is the number of answers. */
    public ratingCount = 'from {0} ratings';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
