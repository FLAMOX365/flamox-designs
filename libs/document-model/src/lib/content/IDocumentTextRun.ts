/**
 * A uniformly styled part of a paragraph.
 *
 * @public
 */
export interface IDocumentTextRun {
    /**
     * The text. `\n` is an intended line break.
     *
     * @public
     * @readonly
     */
    readonly text: string;

    /**
     * Whether the text is emphasized.
     *
     * @public
     * @readonly
     */
    readonly strong: boolean;

    /**
     * Whether the text is crossed out.
     *
     * @public
     * @readonly
     */
    readonly deleted: boolean;
}
