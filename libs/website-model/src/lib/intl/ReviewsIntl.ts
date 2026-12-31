import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * A section with reviews.
 *
 * @public
 */
export class ReviewsIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Reviews';
    public next = 'Next reviews';
    public previous = 'Previous reviews';
    /** `{0}` is the person. */
    public author = 'Review by {0}';
    /** `{0}` is the number of stars. */
    public stars = '{0} out of 5 stars';
    public oneReview = 'from one review';
    /** `{0}` is the number of reviews. */
    public count = 'from {0} reviews';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
