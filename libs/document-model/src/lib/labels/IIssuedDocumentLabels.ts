/**
 * The wording that only documents with the schema version 1 of the sealed design print.
 *
 * @public
 */
export interface IIssuedDocumentLabels {
    /**
     * The label of the document number.
     *
     * @public
     * @readonly
     */
    readonly number: string;

    /**
     * The label of the contact in the head.
     *
     * @public
     * @readonly
     */
    readonly contact: string;

    /**
     * The label of the payment.
     *
     * @public
     * @readonly
     */
    readonly payment: string;

    /**
     * The heading above the wording of the agreement.
     *
     * @public
     * @readonly
     */
    readonly agreement: string;

    /**
     * The greeting on a cover page without a salutation.
     *
     * @public
     * @readonly
     */
    readonly greeting: string;

    /**
     * Names the person who made the document.
     *
     * @public
     * @param name - The full name.
     * @returns The line below the title of a cover page.
     */
    author(name: string): string;

    /**
     * Leads from the cover page to the document.
     *
     * @public
     * @param title - The title of the document.
     * @param project - What the document is about.
     * @returns The sentence below the greeting.
     */
    introduction(title: string, project: string): string;
}
