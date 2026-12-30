// #region Imports

import type { IGroundColors } from '@flamox365/design-model';

// #endregion

/** Which color of the chosen ground a design uses for which surface. */
export interface IEmailSurfaces {
    readonly ground: keyof IGroundColors;
    readonly card: keyof IGroundColors;
    readonly panel: keyof IGroundColors;
    readonly tint: keyof IGroundColors;
    readonly line: keyof IGroundColors;
}
