// #region Imports

import type { StarterImageId } from '../pictures/starterImages.js';
import type { IDesignTemplateLook } from './IDesignTemplateLook.js';

// #endregion

/**
 * A prepared look that fits a kind of business. Every medium adds what it shows itself, so all of them match.
 *
 * @public
 * @typeParam TId - The identifier of this template.
 */
export interface IDesignTemplate<TId extends string = string> {
    /**
     * The stored value. It is never renamed, removed or used for another template.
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
     * Explains in English what the template looks like. An application translates it like the name.
     *
     * @public
     * @readonly
     */
    readonly description: string;

    /**
     * The complete look.
     *
     * @public
     * @readonly
     */
    readonly look: IDesignTemplateLook;

    /**
     * The picture every medium starts with.
     *
     * @public
     * @readonly
     */
    readonly picture: StarterImageId;
}
