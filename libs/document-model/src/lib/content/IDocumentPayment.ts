/**
 * The transfer that a document asks for.
 *
 * @public
 */
export interface IDocumentPayment {
    /**
     * The text of the EPC QR code.
     *
     * @public
     * @readonly
     */
    readonly payload: string;

    /**
     * The formatted IBAN of the account.
     *
     * @public
     * @readonly
     */
    readonly iban: string;

    /**
     * The name of the account holder.
     *
     * @public
     * @readonly
     */
    readonly beneficiaryName: string;

    /**
     * The reference of the transfer.
     *
     * @public
     * @readonly
     */
    readonly remittance: string;

    /**
     * When the amount is due.
     *
     * @public
     * @readonly
     */
    readonly dueText: string | null;
}
