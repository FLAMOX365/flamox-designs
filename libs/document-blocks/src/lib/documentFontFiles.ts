// #region Imports

import { documentHeadingCuts, documentTextCuts } from './designs/documentFontCuts.js';
import { typefaceFiles } from './engine/typefaceFiles.js';
import { issuedTypefaces } from './issued/v1/issuedTypefaces.js';

// #endregion

const cuts = [
    ...[...Object.values(issuedTypefaces), ...Object.values(documentTextCuts)].flatMap((texts) => Object.values(texts)),
    ...Object.values(documentHeadingCuts),
];

/**
 * Every font file that a document may need, as a path below the folder `fonts` of this package. An application that packs its files checks them against this list.
 *
 * @public
 */
export const documentFontFiles: readonly string[] = Object.freeze([...new Set(cuts.flatMap(typefaceFiles))].sort());
