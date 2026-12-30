/**
 * The fixed wording of the areas below a message, in the language of the email. The caller owns the texts; this package contains none.
 *
 * @public
 */
export interface IEmailAreaLabels {
    /**
     * The heading above the contact person.
     *
     * @public
     * @readonly
     */
    readonly contact: string;

    /**
     * The link that writes to the contact person.
     *
     * @public
     * @readonly
     */
    readonly writeEmail: string;

    /**
     * The heading above the next steps.
     *
     * @public
     * @readonly
     */
    readonly steps: string;

    /**
     * The heading above rating and comment.
     *
     * @public
     * @readonly
     */
    readonly voices: string;

    /**
     * The average. `{0}` stands for the number.
     *
     * @public
     * @readonly
     */
    readonly rating: string;

    /**
     * The number of answers. `{1}` stands for the number.
     *
     * @public
     * @readonly
     */
    readonly ratingCount: string;

    /**
     * The comment in the quotation marks of the language. `{0}` stands for the comment.
     *
     * @public
     * @readonly
     */
    readonly quote: string;

    /**
     * Where the comment comes from.
     *
     * @public
     * @readonly
     */
    readonly quoteSource: string;

    /**
     * The heading above seals, certificates and memberships.
     *
     * @public
     * @readonly
     */
    readonly awards: string;

    /**
     * The heading above the location.
     *
     * @public
     * @readonly
     */
    readonly place: string;

    /**
     * The link to the route planner.
     *
     * @public
     * @readonly
     */
    readonly route: string;

    /**
     * The heading above the opening hours.
     *
     * @public
     * @readonly
     */
    readonly openingHours: string;
}
