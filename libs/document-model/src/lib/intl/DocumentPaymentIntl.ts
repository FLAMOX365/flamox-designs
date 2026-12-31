import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The code for a transfer.
 *
 * @public
 */
export class DocumentPaymentIntl extends ElementIntlBase {
    // #region Fields

    /** The heading beside a large code. */
    public heading = 'Pay easily by QR code';
    /** How to use a large code. */
    public instruction = 'Scan the code with your banking app. Amount and reference are already filled in.';
    /** The word in front of the reference of the transfer. */
    public reference = 'Reference';
    /** The heading beside a small code. */
    public shortHeading = 'Pay by QR code';
    /** How to use a small code. */
    public shortInstruction = 'Just scan it with your banking app.';
    /** How to use a small code when the details of the transfer follow. */
    public codeInstruction = 'Scan the code with your banking app.';
    /** The word in front of the reference where room is short. */
    public shortReference = 'Reference';
    /** Asks for the transfer where the code stands in another place. `{0}` is the IBAN, `{1}` the beneficiary, `{2}` the reference. */
    public sentence = 'Please transfer the amount to the account {0} ({1}) and state {2} as the reference.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
