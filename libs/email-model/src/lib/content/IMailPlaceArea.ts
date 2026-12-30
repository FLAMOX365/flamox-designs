/**
 * A location of the organization.
 *
 * @public
 */
export interface IMailPlaceArea {
    /**
     * The name of the location.
     *
     * @public
     * @readonly
     */
    readonly name: string;

    /**
     * The postal address, one entry per line.
     *
     * @public
     * @readonly
     */
    readonly addressLines: ReadonlyArray<string>;

    /**
     * The address of the route planner.
     *
     * @public
     * @readonly
     */
    readonly routeUrl: string;

    /**
     * The opening hours, one entry per line. Empty when none are known.
     *
     * @public
     * @readonly
     */
    readonly openingHours: ReadonlyArray<string>;
}
