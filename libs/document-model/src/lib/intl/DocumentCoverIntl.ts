import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The cover page.
 *
 * @public
 */
export class DocumentCoverIntl extends ElementIntlBase {
    // #region Fields

    /** The word in front of the title. */
    public lead = 'Your';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
