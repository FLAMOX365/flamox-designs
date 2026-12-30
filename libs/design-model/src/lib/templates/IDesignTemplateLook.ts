// #region Imports

import type { DesignId } from '../designs/designs.js';
import type { FontId } from '../fonts/fonts.js';
import type { DesignAppearance } from '../look/appearanceOptions.js';
import type { DesignCorners } from '../look/cornerOptions.js';
import type { DesignGround } from '../look/groundOptions.js';
import type { DesignHeadingColor } from '../look/headingColorOptions.js';
import type { DesignSpacing } from '../look/spacingOptions.js';

// #endregion

/**
 * The complete look of a template. Unlike a stored look it always has its own colors and only knows choices of this version.
 *
 * @public
 */
export interface IDesignTemplateLook {
    readonly design: DesignId;
    readonly mainColor: string;
    readonly secondColor: string;
    readonly headingFont: FontId;
    readonly textFont: FontId;
    readonly corners: DesignCorners;
    readonly spacing: DesignSpacing;
    readonly appearance: DesignAppearance;
    readonly ground: DesignGround;
    readonly headingColor: DesignHeadingColor;
}
