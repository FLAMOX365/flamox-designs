// #region Imports

import type { EmailTone } from './IEmailPalette.js';

// #endregion

/** The color roles of one element. */
export interface IEmailTones {
    readonly text?: EmailTone;
    readonly fill?: EmailTone;
    readonly border?: EmailTone;
}
