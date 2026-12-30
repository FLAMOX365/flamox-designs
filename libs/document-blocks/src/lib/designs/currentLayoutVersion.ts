// #region Imports

import { findDesign } from '@flamox365/design-model';
import { documentLayoutVersions } from './documentLayoutVersions.js';

// #endregion

/**
 * Tells which drawing of a design applies to a document that is issued now. It becomes part of the sealed design.
 *
 * @public
 * @param designId - The identifier of the design.
 * @returns The number of the newest drawing, starting with 1.
 * @throws A RangeError for an unknown design.
 */
export function currentLayoutVersion(designId: string): number {
    return documentLayoutVersions[findDesign(designId).id].length;
}
