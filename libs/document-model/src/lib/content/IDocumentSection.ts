/**
 * Paragraphs under a common heading.
 *
 * @public
 */
export interface IDocumentSection {
    /**
     * The heading.
     *
     * @public
     * @readonly
     */
    readonly heading: string | null;

    /**
     * The paragraphs in reading order.
     *
     * @public
     * @readonly
     */
    readonly paragraphs: readonly string[];
}
