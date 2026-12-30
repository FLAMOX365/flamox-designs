// #region Imports

import type { DocumentDesignKind } from './documentDesignKinds.js';

// #endregion

/**
 * Tells whether a document accompanies a sale. Only such a document shows steps and pictures of products.
 *
 * @public
 * @param kind - The kind of the document.
 * @returns Whether the document accompanies a sale.
 */
export function isSalesDocument(kind: DocumentDesignKind): boolean {
    return kind === 'OFFER' || kind === 'ORDER_CONFIRMATION';
}
