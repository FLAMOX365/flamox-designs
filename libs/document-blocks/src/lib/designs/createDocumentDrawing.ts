// #region Imports

import { findDesign, type ShippedFontId } from '@flamox365/design-model';
import type { CurrentSealedDocumentDesign } from '@flamox365/document-model';
import type { IDocumentDrawing } from '../IDocumentDrawing.js';
import { createDocumentStyle } from './createDocumentStyle.js';
import { documentHeadingCuts, documentTextCuts } from './documentFontCuts.js';
import { documentLayoutVersions } from './documentLayoutVersions.js';

// #endregion

/**
 * Finds the drawing of a design that was sealed in the form of today.
 *
 * @public
 * @param design - The sealed design.
 * @returns The drawing the document was issued with.
 * @throws A RangeError for an unknown design, drawing, font or choice, so a document never appears in another look.
 */
export function createDocumentDrawing(design: CurrentSealedDocumentDesign): IDocumentDrawing {
    const { settings, layoutVersion } = design;
    const { id } = findDesign(settings.design);
    const version = documentLayoutVersions[id][layoutVersion - 1];
    if (!version) throw new RangeError(`Unknown drawing ${layoutVersion} of the design ${id}.`);
    return {
        typeface: {
            ...documentTextCuts[shippedFont(settings.textFont)],
            display: documentHeadingCuts[shippedFont(settings.headingFont)],
        },
        hasNarrowHyphen: true,
        style: createDocumentStyle(design, version),
        create: (context) => version.create(context),
    };
}

function shippedFont(id: string): ShippedFontId {
    if (!Object.hasOwn(documentTextCuts, id)) throw new RangeError(`Unknown font: ${id}.`);
    return id as ShippedFontId;
}
