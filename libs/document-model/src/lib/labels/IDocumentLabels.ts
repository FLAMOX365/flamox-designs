// #region Imports

import type { IDocumentPaymentLabels } from './IDocumentPaymentLabels.js';
import type { IIssuedDocumentLabels } from './IIssuedDocumentLabels.js';

// #endregion

/**
 * The finished wording that a drawing adds to the content of a document. The packages contain no texts, so the application supplies them in the language of the document. An issued document is drawn again with them, so the wording of an issued document must not change.
 *
 * @public
 */
export interface IDocumentLabels {
    /**
     * The locale of numbers and amounts, for example `de-DE`.
     *
     * @public
     * @readonly
     */
    readonly locale: string;

    /**
     * The column with the number of a position.
     *
     * @public
     * @readonly
     */
    readonly position: string;

    /**
     * The column with the text of a position.
     *
     * @public
     * @readonly
     */
    readonly service: string;

    /**
     * The column with the quantity.
     *
     * @public
     * @readonly
     */
    readonly quantity: string;

    /**
     * The column with the price of one piece. A document may bring its own title.
     *
     * @public
     * @readonly
     */
    readonly unitPrice: string;

    /**
     * The column with the amount of a position. A document may bring its own title.
     *
     * @public
     * @readonly
     */
    readonly amount: string;

    /**
     * The line for place and date beside a signature.
     *
     * @public
     * @readonly
     */
    readonly placeAndDate: string;

    /**
     * The word in front of the title on a cover page.
     *
     * @public
     * @readonly
     */
    readonly coverLead: string;

    /**
     * The headings of the optional areas.
     *
     * @public
     * @readonly
     */
    readonly areas: Readonly<Record<'CONTACT' | 'STEPS' | 'REPUTATION' | 'PLACE' | 'AWARDS', string>>;

    /**
     * The wording around the code for a transfer.
     *
     * @public
     * @readonly
     */
    readonly payment: IDocumentPaymentLabels;

    /**
     * The wording of documents with the schema version 1 of the sealed design.
     *
     * @public
     * @readonly
     */
    readonly issued: IIssuedDocumentLabels;

    /**
     * Labels a page.
     *
     * @public
     * @param number - The number of the page.
     * @param count - The number of all pages without the cover page.
     * @returns The label.
     */
    page(number: number, count: number): string;

    /**
     * Labels the amount that comes from the page before.
     *
     * @public
     * @param page - The number of that page.
     * @returns The label.
     */
    carriedFrom(page: number): string;

    /**
     * Labels the amount that continues on the next page.
     *
     * @public
     * @param page - The number of that page.
     * @returns The label.
     */
    carriedTo(page: number): string;

    /**
     * Names the number of the document in a line with other details.
     *
     * @public
     * @param number - The number of the document.
     * @returns The label.
     */
    documentNumber(number: string): string;

    /**
     * Puts the words of a customer into quotation marks.
     *
     * @public
     * @param words - The words.
     * @returns The quote.
     */
    quote(words: string): string;

    /**
     * Names the average rating.
     *
     * @public
     * @param average - The formatted average.
     * @returns The text beside the stars.
     */
    ratingAverage(average: string): string;

    /**
     * Names how many customers rated.
     *
     * @public
     * @param count - The formatted number.
     * @returns The text behind the average.
     */
    ratingCount(count: string): string;
}
