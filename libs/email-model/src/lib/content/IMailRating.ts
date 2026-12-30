/**
 * The result of the customer survey.
 *
 * @public
 */
export interface IMailRating {
    /**
     * The average from 1 to 5.
     *
     * @public
     * @readonly
     */
    readonly average: number;

    /**
     * The number of answers behind the average.
     *
     * @public
     * @readonly
     */
    readonly answerCount: number;
}
