/**
 * Tells whether a setting can currently have an effect.
 *
 * @public
 */
export interface IFieldAvailability {
    readonly available: boolean;
    /** Explains to the user what is missing. `{0}` stands for the page. */
    readonly reason?: string;
    /** The page that has to be turned on. */
    readonly page?: string;
}
