// #region Imports

import { z } from 'zod';

// #endregion

const maximumImageCharacters = 1_500_000;

/**
 * Checks a small picture that travels inside a sealed design, such as a logo or a portrait.
 *
 * @public
 */
export const sealedDocumentImageSchema = z.strictObject({
    mediaType: z.enum(['image/png', 'image/jpeg']),
    // The Base64 encoded file.
    data: z.base64().max(maximumImageCharacters),
});

/**
 * A small picture that travels inside a sealed design.
 *
 * @public
 */
export type SealedDocumentImage = z.output<typeof sealedDocumentImageSchema>;
