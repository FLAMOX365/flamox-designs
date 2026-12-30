/**
 * One printed line or part of a line in CSS pixels from the top left corner of its page.
 *
 * @public
 */
export interface IPrintedText {
    /**
     * The printed page number. The cover page is page 0.
     *
     * @public
     * @readonly
     */
    readonly page: number;

    /**
     * The text.
     *
     * @public
     * @readonly
     */
    readonly text: string;

    /**
     * The left edge.
     *
     * @public
     * @readonly
     */
    readonly x: number;

    /**
     * The distance of the baseline from the upper edge.
     *
     * @public
     * @readonly
     */
    readonly baseline: number;

    /**
     * The size in pixels.
     *
     * @public
     * @readonly
     */
    readonly size: number;

    /**
     * The width in pixels.
     *
     * @public
     * @readonly
     */
    readonly width: number;
}
