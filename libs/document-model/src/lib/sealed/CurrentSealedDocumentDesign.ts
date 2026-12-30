// #region Imports

import { z } from 'zod';
import { issuedSealedDocumentDesignSchema } from '../issued/v1/IssuedSealedDocumentDesign.js';
import { documentDesignSettingsSchema } from '../settings/DocumentDesignSettings.js';

// #endregion

/**
 * Checks the form in which documents are sealed today.
 *
 * @public
 */
export const currentSealedDocumentDesignSchema = issuedSealedDocumentDesignSchema.extend({
    schemaVersion: z.literal(2),
    settings: documentDesignSettingsSchema,
    // The drawing of the design at the time of sealing, so a later look never reaches an issued document.
    layoutVersion: z.number().int().positive(),
});

/**
 * The form in which documents are sealed today.
 *
 * @public
 */
export type CurrentSealedDocumentDesign = z.output<typeof currentSealedDocumentDesignSchema>;
