import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The way to the current page.
 *
 * @public
 */
export class BreadcrumbsIntl extends ElementIntlBase {
    // #region Fields

    public label = 'Path to this page';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
