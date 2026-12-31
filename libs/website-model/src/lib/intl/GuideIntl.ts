import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The articles of the guide.
 *
 * @public
 */
export class GuideIntl extends ElementIntlBase {
    // #region Fields

    public moreArticles = 'More articles';
    /** `{0}` is the topic or day. */
    public oneMinute = '{0}, 1 minute to read';
    /** `{0}` is the topic or day, `{1}` the number of minutes. */
    public minutes = '{0}, {1} minutes to read';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
