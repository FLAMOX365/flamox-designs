// #region Imports

import { IntlCollection, type IntlLabel } from '@flamox365/design-model';
import { DocumentAwardsIntl } from './DocumentAwardsIntl.js';
import { DocumentContactIntl } from './DocumentContactIntl.js';
import { DocumentCoverIntl } from './DocumentCoverIntl.js';
import { DocumentIssuedIntl } from './DocumentIssuedIntl.js';
import { DocumentPageIntl } from './DocumentPageIntl.js';
import { DocumentPaymentIntl } from './DocumentPaymentIntl.js';
import { DocumentPlaceIntl } from './DocumentPlaceIntl.js';
import { DocumentPositionsIntl } from './DocumentPositionsIntl.js';
import { DocumentReputationIntl } from './DocumentReputationIntl.js';
import { DocumentSignatureIntl } from './DocumentSignatureIntl.js';
import { DocumentStepsIntl } from './DocumentStepsIntl.js';

// #endregion

/**
 * The labels that a drawing adds to the content of a document. They are English until an application assigns its translations.
 *
 * @remarks An issued document is drawn again with them, so an application never changes the labels of an issued document.
 *
 * @public
 */
export class DocumentIntl extends IntlCollection {
    // #region Fields

    public readonly page = new DocumentPageIntl();
    public readonly cover = new DocumentCoverIntl();
    public readonly positions = new DocumentPositionsIntl();
    public readonly signature = new DocumentSignatureIntl();
    public readonly contact = new DocumentContactIntl();
    public readonly steps = new DocumentStepsIntl();
    public readonly reputation = new DocumentReputationIntl();
    public readonly place = new DocumentPlaceIntl();
    public readonly awards = new DocumentAwardsIntl();
    public readonly payment = new DocumentPaymentIntl();
    public readonly issued = new DocumentIssuedIntl();

    // #endregion

    // #region Ctor

    public constructor(locale = 'en') {
        super();
        this.locale = locale;
    }

    // #endregion
}

/**
 * Names a text of a document, for example `page.number`.
 *
 * @public
 */
export type DocumentLabel = IntlLabel<DocumentIntl>;
