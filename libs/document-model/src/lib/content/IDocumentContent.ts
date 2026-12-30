// #region Imports

import type { DocumentDesignKind } from '../kinds/documentDesignKinds.js';
import type { DocumentPart } from './DocumentPart.js';
import type { IDocumentContact } from './IDocumentContact.js';
import type { IDocumentCover } from './IDocumentCover.js';
import type { IDocumentFact } from './IDocumentFact.js';
import type { IDocumentSection } from './IDocumentSection.js';

// #endregion

/**
 * Everything one document says, independent of how it looks.
 *
 * @public
 */
export interface IDocumentContent {
    /**
     * The kind of the document.
     *
     * @public
     * @readonly
     */
    readonly kind: DocumentDesignKind;

    /**
     * The language of the texts. Without a value it is German.
     *
     * @public
     * @readonly
     */
    readonly language?: 'de' | 'en';

    /**
     * Whether to refuse a character that no font contains. Evidence must not be printed differently than it was written.
     *
     * @public
     * @readonly
     */
    readonly isExact?: boolean;

    /**
     * The title in the information of the PDF.
     *
     * @public
     * @readonly
     */
    readonly documentTitle: string;

    /**
     * The author in the information of the PDF.
     *
     * @public
     * @readonly
     */
    readonly author: string;

    /**
     * The keywords in the information of the PDF.
     *
     * @public
     * @readonly
     */
    readonly keywords?: readonly string[];

    /**
     * When the document was created. The same content always leads to the same file.
     *
     * @public
     * @readonly
     */
    readonly createdAt: Date;

    /**
     * The printed title.
     *
     * @public
     * @readonly
     */
    readonly title: string;

    /**
     * The number of the document.
     *
     * @public
     * @readonly
     */
    readonly number: string | null;

    /**
     * The formatted date.
     *
     * @public
     * @readonly
     */
    readonly date: string;

    /**
     * The line of the sender above the address.
     *
     * @public
     * @readonly
     */
    readonly returnAddress: string;

    /**
     * The lines of the address. A document without them starts directly with its text.
     *
     * @public
     * @readonly
     */
    readonly recipient: readonly string[];

    /**
     * Up to four facts for the head.
     *
     * @public
     * @readonly
     */
    readonly facts: readonly IDocumentFact[];

    /**
     * The amount that the head may repeat.
     *
     * @public
     * @readonly
     */
    readonly total: IDocumentFact | null;

    /**
     * The person who looks after the recipient.
     *
     * @public
     * @readonly
     */
    readonly contact: IDocumentContact | null;

    /**
     * The salutation.
     *
     * @public
     * @readonly
     */
    readonly salutation: string | null;

    /**
     * The paragraphs below the salutation.
     *
     * @public
     * @readonly
     */
    readonly introduction: readonly string[];

    /**
     * The running content in reading order.
     *
     * @public
     * @readonly
     */
    readonly parts: readonly DocumentPart[];

    /**
     * What happens next. Only offers and order confirmations have steps.
     *
     * @public
     * @readonly
     */
    readonly steps: readonly string[];

    /**
     * The four columns of the footer: company, contact, register and bank.
     *
     * @public
     * @readonly
     */
    readonly footer: readonly IDocumentSection[];

    /**
     * The content of the cover page, or `null` for a document without one.
     *
     * @public
     * @readonly
     */
    readonly cover: IDocumentCover | null;
}
