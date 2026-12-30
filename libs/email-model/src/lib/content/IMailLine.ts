/**
 * A line of text in which only the value carries a link. The label stays plain text.
 *
 * @public
 */
export interface IMailLine {
    /**
     * The text before the value.
     *
     * @public
     * @readonly
     */
    readonly label: string;

    /**
     * The text that carries the link.
     *
     * @public
     * @readonly
     */
    readonly value: string;

    /**
     * The text behind the value.
     *
     * @public
     * @readonly
     */
    readonly suffix: string;

    /**
     * The checked address. Empty for a line without a link.
     *
     * @public
     * @readonly
     */
    readonly url: string;
}
