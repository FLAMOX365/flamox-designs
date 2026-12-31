import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The place for a signature.
 *
 * @public
 */
export class DocumentSignatureIntl extends ElementIntlBase {
    // #region Fields

    public placeAndDate = 'Place, date';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
