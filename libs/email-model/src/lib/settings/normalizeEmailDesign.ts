// #region Imports

import type { EmailDesignSettings } from './EmailDesignSettings.js';

// #endregion

/**
 * Brings settings into the one form in which they are stored. A picture only counts while it is switched on, and it is only on while there is one.
 *
 * @public
 * @param settings - The checked settings.
 * @returns The same choices in their stored form.
 */
export function normalizeEmailDesign(settings: EmailDesignSettings): EmailDesignSettings {
    const showImage = settings.showImage && settings.imageId !== null;
    return {
        ...settings,
        mainColor: settings.mainColor?.toUpperCase() ?? null,
        secondColor: settings.secondColor?.toUpperCase() ?? null,
        showImage,
        imageId: showImage ? settings.imageId : null,
    };
}
