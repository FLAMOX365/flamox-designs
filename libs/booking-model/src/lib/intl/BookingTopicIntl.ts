import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The choice of a topic.
 *
 * @public
 */
export class BookingTopicIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` is the duration in minutes. */
    public atCustomer = '{0} minutes · at your home';
    public label = 'Your topic';
    /** `{0}` is the duration in minutes. */
    public showroom = '{0} minutes · in our showroom';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
