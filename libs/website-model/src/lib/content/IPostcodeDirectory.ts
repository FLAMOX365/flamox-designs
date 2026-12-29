/**
 * A place on earth in degrees.
 *
 * @public
 */
export interface IPosition {
    readonly latitude: number;
    readonly longitude: number;
}

/**
 * Knows where postcodes lie. The host brings the data and names where it comes from.
 *
 * @public
 */
export interface IPostcodeDirectory {
    /** The origin of the data. The search for the nearest site links to it. */
    readonly source: { readonly name: string; readonly url: string };
    /**
     * Finds the position of a postcode.
     *
     * @returns Several positions when more than one country uses the postcode, and none for an unknown one.
     */
    find(postcode: string): readonly IPosition[];
}
