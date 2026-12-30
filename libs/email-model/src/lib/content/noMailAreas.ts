// #region Imports

import type { IMailAreas } from './IMailAreas.js';

// #endregion

/**
 * An email without any area.
 *
 * @public
 */
export const NO_MAIL_AREAS: IMailAreas = Object.freeze({
    contact: null,
    steps: [],
    rating: null,
    quote: null,
    awards: [],
    place: null,
    social: [],
});
