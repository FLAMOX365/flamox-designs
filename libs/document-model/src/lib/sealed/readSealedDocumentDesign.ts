// #region Imports

import { standardIssuedDocumentDesign } from '../issued/v1/standardIssuedDocumentDesign.js';
import { type SealedDocumentDesign, sealedDocumentDesignSchema } from './SealedDocumentDesign.js';

// #endregion

/**
 * Reads the design sealed in a snapshot. Documents issued without one keep the standard look of their time.
 *
 * @public
 * @param sealed - The stored value.
 * @returns The design of the document.
 * @throws A ZodError for anything that is not a sealed design, so a document never appears in another look.
 */
export function readSealedDocumentDesign(sealed: unknown): SealedDocumentDesign {
    return sealed === undefined || sealed === null ? standardIssuedDocumentDesign : sealedDocumentDesignSchema.parse(sealed);
}
