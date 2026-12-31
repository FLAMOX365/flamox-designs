import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The head and the foot of a page.
 *
 * @public
 */
export class DocumentPageIntl extends ElementIntlBase {
    // #region Fields

    /** `{0}` is the number of the page, `{1}` the number of all pages without the cover page. */
    public number = 'Page {0} of {1}';
    /** The number of the document in a line with other details. `{0}` is the number. */
    public documentNumber = 'No. {0}';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
