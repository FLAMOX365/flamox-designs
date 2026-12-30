// #region Imports

import type { IDesignOption } from './IDesignOption.js';

// #endregion

const directory = [
    { id: 'square', name: 'Square', description: 'sharp corners, strict', radius: 0 },
    {
        id: 'soft',
        name: 'Slightly round',
        description: 'slightly rounded corners',
        radius: 8,
    },
    { id: 'round', name: 'Round', description: 'strongly rounded corners, friendly', radius: 18 },
] as const satisfies readonly (IDesignOption & { readonly radius: number })[];

/**
 * The identifier of a choice of corners.
 *
 * @public
 */
export type DesignCorners = (typeof directory)[number]['id'];

/**
 * Every rounding of cards, pictures, fields and buttons, with its radius in pixels. A medium may convert the radius, but never adds an own choice.
 *
 * @public
 */
export const cornerOptions: readonly ((IDesignOption & { readonly radius: number }) & IDesignOption<DesignCorners>)[] = Object.freeze([...directory]);
