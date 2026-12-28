/**
 * Tells whether a setting can currently have an effect.
 *
 * @public
 */
export interface IFieldAvailability {
    readonly available: boolean;
    /** Explains to the user what is missing. */
    readonly reason?: string;
}
