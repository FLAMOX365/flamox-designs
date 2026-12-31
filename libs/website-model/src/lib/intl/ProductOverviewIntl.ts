import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The page of a product with its choices.
 *
 * @public
 */
export class ProductOverviewIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` lists the changed choices. */
    public adjusted = 'This combination does not exist. We changed for you: {0}.';
    public print = 'Print or save as PDF';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
