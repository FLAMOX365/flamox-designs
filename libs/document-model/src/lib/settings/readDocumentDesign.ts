// #region Imports

import { type IDesignSettingsReading, readDesignSettings } from '@flamox365/design-model';
import { defaultDocumentDesign } from './defaultDocumentDesign.js';
import { type DocumentDesignSettings, documentDesignSettingsSchema } from './DocumentDesignSettings.js';

// #endregion

/**
 * Reads settings that another version of the package may have written.
 *
 * @public
 * @param stored - The stored value.
 * @returns The settings and the names of those that had to be replaced by their default.
 */
export function readDocumentDesign(stored: unknown): IDesignSettingsReading<DocumentDesignSettings> {
    return readDesignSettings(documentDesignSettingsSchema.shape, defaultDocumentDesign, stored);
}
