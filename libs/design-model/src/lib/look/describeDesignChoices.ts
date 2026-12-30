// #region Imports

import type { DesignMedium } from '../designs/DesignMedium.js';
import { selectableDesigns } from '../designs/designs.js';
import { fonts } from '../fonts/fonts.js';
import type { IDesignOption } from './IDesignOption.js';
import { appearanceOptions } from './appearanceOptions.js';
import { cornerOptions } from './cornerOptions.js';
import { groundOptions } from './groundOptions.js';
import { headingColorOptions } from './headingColorOptions.js';
import { spacingOptions } from './spacingOptions.js';

// #endregion

const describe = (options: readonly Pick<IDesignOption, 'id' | 'description'>[]): Record<string, string> =>
    Object.fromEntries(options.map(({ id, description }) => [id, description]));

/**
 * Describes every choice of the shared look for an assistant, each identifier with its description. A new design or option reaches every assistant with the next version of this package.
 *
 * @public
 * @param medium - The medium whose look the assistant suggests.
 * @param current - The design in use; it stays available after it was withdrawn.
 * @returns The choices by property; heading and text font share `fonts`.
 */
export function describeDesignChoices(medium: DesignMedium, current?: string | null): Record<string, Record<string, string>> {
    return {
        design: describe(selectableDesigns(current).map(({ id, media }) => ({ id, description: media[medium].description }))),
        fonts: describe(fonts),
        corners: describe(cornerOptions),
        spacing: describe(spacingOptions),
        appearance: describe(appearanceOptions),
        ground: describe(groundOptions),
        headingColor: describe(headingColorOptions),
    };
}
