import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * Ranges of technical values, for example in filters.
 *
 * @public
 */
export class RangeIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` is the highest value with its unit. */
    public upTo = 'up to {0}';
    /** `{0}` is the lowest value with its unit. */
    public over = 'over {0}';
    /** `{0}` is the lowest value, `{1}` the highest with its unit. */
    public overTo = 'over {0} to {1}';
    /** `{0}` is the lowest value, `{1}` the highest with its unit. */
    public fromTo = '{0} to {1}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
