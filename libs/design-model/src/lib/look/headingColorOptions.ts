// #region Imports

import type { IDesignOption } from './IDesignOption.js';

// #endregion

const directory = [
    { id: 'dark', name: 'Dark', description: 'headings in the strong text color' },
    {
        id: 'main',
        name: 'Main color',
        description: 'headings in the main color',
    },
] as const satisfies readonly IDesignOption[];

/**
 * The identifier of a color of the headings.
 *
 * @public
 */
export type DesignHeadingColor = (typeof directory)[number]['id'];

/**
 * Every color of the headings.
 *
 * @public
 */
export const headingColorOptions: readonly IDesignOption<DesignHeadingColor>[] = Object.freeze([...directory]);
