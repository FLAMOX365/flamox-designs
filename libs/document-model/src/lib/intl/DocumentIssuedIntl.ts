import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * What only documents with the schema version 1 of the sealed design print.
 *
 * @public
 */
export class DocumentIssuedIntl extends ElementIntlBase {
    // #region Fields

    /** The label of the document number. */
    public number = 'Number';
    /** The label of the contact in the head. */
    public contact = 'Contact';
    /** The label of the payment. */
    public payment = 'Payment';
    /** The heading above the wording of the agreement. */
    public agreement = 'What we agree on';
    /** The greeting on a cover page without a salutation. */
    public greeting = 'Hello';
    /** The line below the title of a cover page. `{0}` is the person who made the document. */
    public author = 'Prepared by {0}';
    /** Leads from the cover page to the document. `{0}` is the title, `{1}` what the document is about. */
    public introduction = 'on the next pages you will find your personal {0}: {1}.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
