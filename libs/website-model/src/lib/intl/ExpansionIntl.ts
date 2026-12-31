import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * Buttons that open and close long content.
 *
 * @public
 */
export class ExpansionIntl extends ElementIntlBase {
    // #region Fields

    public showMore = 'Show more';
    public showLess = 'Show less';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
