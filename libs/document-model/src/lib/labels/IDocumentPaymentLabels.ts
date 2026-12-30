// #region Imports

import type { IDocumentPayment } from '../content/IDocumentPayment.js';

// #endregion

/**
 * The wording around the code for a transfer.
 *
 * @public
 */
export interface IDocumentPaymentLabels {
    /**
     * The heading beside a large code.
     *
     * @public
     * @readonly
     */
    readonly heading: string;

    /**
     * How to use a large code.
     *
     * @public
     * @readonly
     */
    readonly instruction: string;

    /**
     * The word in front of the reference of the transfer.
     *
     * @public
     * @readonly
     */
    readonly reference: string;

    /**
     * The heading beside a small code.
     *
     * @public
     * @readonly
     */
    readonly shortHeading: string;

    /**
     * How to use a small code.
     *
     * @public
     * @readonly
     */
    readonly shortInstruction: string;

    /**
     * How to use a small code when the details of the transfer follow.
     *
     * @public
     * @readonly
     */
    readonly codeInstruction: string;

    /**
     * The word in front of the reference where room is short.
     *
     * @public
     * @readonly
     */
    readonly shortReference: string;

    /**
     * Asks for the transfer where the code stands in another place.
     *
     * @public
     * @param payment - The transfer.
     * @returns The sentence with all details of the transfer.
     */
    sentence(payment: IDocumentPayment): string;
}
