// #region Imports

import type { IEmailPalette } from './IEmailPalette.js';

// #endregion

/** All colors of an email in one appearance. */
export interface IEmailScheme {
    readonly palette: IEmailPalette;
    /** The gradient of the surfaces in the main color, or `null` for flat ones. */
    readonly brandGradient: string | null;
}
