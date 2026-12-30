// #region Imports

import type { IDesignOption } from './IDesignOption.js';

// #endregion

const directory = [
    { id: 'tight', name: 'Tight', description: 'less white space, dense', factor: 0.76 },
    {
        id: 'normal',
        name: 'Normal',
        description: 'the white space of the design',
        factor: 1,
    },
    { id: 'wide', name: 'Wide', description: 'more white space, generous', factor: 1.28 },
] as const satisfies readonly (IDesignOption & { readonly factor: number })[];

/**
 * The identifier of a choice of spacing.
 *
 * @public
 */
export type DesignSpacing = (typeof directory)[number]['id'];

/**
 * Every spacing between and inside sections, as a factor of the spacing of the design.
 *
 * @public
 */
export const spacingOptions: readonly ((IDesignOption & { readonly factor: number }) & IDesignOption<DesignSpacing>)[] = Object.freeze([...directory]);
