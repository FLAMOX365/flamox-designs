// #region Imports

import type { DocumentDesignKind } from './documentDesignKinds.js';

// #endregion

/**
 * Tells whether a document may show the way to the place. A report follows the visit and would only spend another page on it.
 *
 * @public
 * @param kind - The kind of the document.
 * @returns Whether the document may show the place.
 */
export function isPlaceDocument(kind: DocumentDesignKind): boolean {
    return kind !== 'TERMS' && kind !== 'COMMISSION_STATEMENT' && kind !== 'REPORT';
}
