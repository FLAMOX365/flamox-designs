import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * Messages below the fields of a form.
 *
 * @public
 */
export class FormIntl extends ElementIntlBase {
    // #region Fields

    public required = 'Please fill in this field.';
    public invalidEmail = 'Enter a valid email address.';
    public invalid = 'Check what you entered.';
    public agreementRequired = 'Please agree so we may answer you.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
