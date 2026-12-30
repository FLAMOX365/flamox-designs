// #region Imports

import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// #endregion

/**
 * Finds the folder `fonts` of this package. An application that is bundled copies it and reads the files through an `IDocumentFontSource`.
 *
 * @public
 * @returns The absolute path of the folder.
 */
export function documentFontFolder(): string {
    return resolve(dirname(fileURLToPath(import.meta.url)), '../../fonts');
}
