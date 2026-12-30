// #region Imports

import type { DocumentDesignKind } from './documentDesignKinds.js';

// #endregion

/**
 * Tells whether a document asks for money. Such a document shows the picture of its head only on request.
 *
 * @public
 * @param kind - The kind of the document.
 * @returns Whether the document asks for money.
 */
export function isPaymentDocument(kind: DocumentDesignKind): boolean {
    return kind === 'INVOICE' || kind === 'CREDIT_NOTE' || kind === 'REMINDER';
}
