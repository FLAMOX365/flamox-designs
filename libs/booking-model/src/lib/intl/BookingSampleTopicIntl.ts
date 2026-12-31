import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The invented topics of a preview.
 *
 * @public
 */
export class BookingSampleTopicIntl extends ElementIntlBase {
    // #region Fields

    public showroom = 'Advice in the showroom';
    public video = 'Advice by video';
    public visit = 'Visit at your home';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
