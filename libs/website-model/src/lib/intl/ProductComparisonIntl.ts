import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The comparison of products.
 *
 * @public
 */
export class ProductComparisonIntl extends ElementIntlBase {
    // #region Fields

    public empty = 'Nothing to compare yet';
    public emptyHint = 'Tick “Compare” on up to three stoves.';
    public remove = 'Remove';
    /** `{0}` is the product. */
    public removeItem = 'Remove {0} from the comparison';
    public notSpecified = 'Not specified';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
