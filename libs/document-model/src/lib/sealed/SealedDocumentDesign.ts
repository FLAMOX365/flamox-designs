// #region Imports

import { z } from 'zod';
import { issuedSealedDocumentDesignSchema } from '../issued/v1/IssuedSealedDocumentDesign.js';
import { currentSealedDocumentDesignSchema } from './CurrentSealedDocumentDesign.js';

// #endregion

/**
 * Checks the design a document was issued with, in every form that was ever sealed. The design is part of the snapshot of the document, so every later rendering looks like the issued one, whatever the organization publishes afterwards. Only the large head picture stays a reference.
 *
 * @public
 */
export const sealedDocumentDesignSchema = z.discriminatedUnion('schemaVersion', [issuedSealedDocumentDesignSchema, currentSealedDocumentDesignSchema]);

/**
 * The design a document was issued with.
 *
 * @public
 */
export type SealedDocumentDesign = z.output<typeof sealedDocumentDesignSchema>;
