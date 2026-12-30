/**
 * The permanent identifiers of the directory of designs.
 *
 * @public
 */
export interface IReleasedIds {
    /**
     * The identifiers of the designs.
     *
     * @public
     * @readonly
     */
    readonly designs: readonly string[];

    /**
     * The identifiers of the fonts.
     *
     * @public
     * @readonly
     */
    readonly fonts: readonly string[];
}
