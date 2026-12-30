/**
 * The options of the check for released identifiers.
 *
 * @public
 */
export interface IReleasedIdsOptions {
    /**
     * The checked-in list of identifiers, relative to the workspace root.
     *
     * @public
     * @readonly
     */
    readonly file: string;
}
