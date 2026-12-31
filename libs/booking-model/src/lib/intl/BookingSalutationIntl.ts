import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The salutations a customer can choose.
 *
 * @public
 */
export class BookingSalutationIntl extends ElementIntlBase {
    // #region Fields

    public DIVERSE = 'Non-binary';
    public MR = 'Mr';
    public MS = 'Ms';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
