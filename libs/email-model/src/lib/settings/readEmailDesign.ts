// #region Imports

import { type IDesignSettingsReading, readDesignSettings } from '@flamox365/design-model';
import { defaultEmailDesign } from './defaultEmailDesign.js';
import { type EmailDesignSettings, emailDesignSettingsSchema } from './EmailDesignSettings.js';

// #endregion

/**
 * Reads settings that another version of the package may have written.
 *
 * @public
 * @param stored - The stored value.
 * @returns The settings and the names of those that had to be replaced by their default.
 */
export function readEmailDesign(stored: unknown): IDesignSettingsReading<EmailDesignSettings> {
    return readDesignSettings(emailDesignSettingsSchema.shape, defaultEmailDesign, stored);
}
