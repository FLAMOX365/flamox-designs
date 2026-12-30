// #region Imports

import type { IDesignOption } from './IDesignOption.js';

// #endregion

const directory = [
    {
        id: 'system',
        name: 'Same as device',
        description: 'follows the device of the reader',
    },
    { id: 'light', name: 'Always light', description: 'always light' },
    { id: 'dark', name: 'Always dark', description: 'always dark' },
] as const satisfies readonly IDesignOption[];

/**
 * The identifier of a choice between light and dark.
 *
 * @public
 */
export type DesignAppearance = (typeof directory)[number]['id'];

/**
 * Light, dark or as the device of the reader asks for. A printed medium is always light.
 *
 * @public
 */
export const appearanceOptions: readonly IDesignOption<DesignAppearance>[] = Object.freeze([...directory]);
