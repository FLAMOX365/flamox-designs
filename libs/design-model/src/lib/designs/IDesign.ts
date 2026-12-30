// #region Imports

import type { DesignMedium } from './DesignMedium.js';
import type { IDesignMedium } from './IDesignMedium.js';

// #endregion

/**
 * A complete look. Switching it never changes content.
 *
 * @public
 * @typeParam TId - The identifier of this design.
 */
export interface IDesign<TId extends string = string> {
    /**
     * The stored value. It is never renamed, removed or used for another design.
     *
     * @public
     * @readonly
     */
    readonly id: TId;

    /**
     * The English name. An application translates it by the identifier and shows this one until it has a translation.
     *
     * @public
     * @readonly
     */
    readonly name: string;

    /**
     * Explains the look in English. An application translates it like the name.
     *
     * @public
     * @readonly
     */
    readonly description: string;

    /**
     * A complete SVG with a view box of 300 × 188. Its colors come from the variables `--sketch-main`, `--sketch-surface`, `--sketch-line`, `--sketch-text` and `--sketch-light`.
     *
     * @public
     * @readonly
     */
    readonly sketch: string;

    /**
     * What the design means for each medium.
     *
     * @public
     * @readonly
     */
    readonly media: Readonly<Record<DesignMedium, IDesignMedium>>;

    /**
     * A withdrawn design is no longer offered, but everything that uses it keeps its look.
     *
     * @public
     * @readonly
     */
    readonly selectable: boolean;
}
