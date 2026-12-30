/**
 * The colors of surfaces, lines and texts for light or dark, each in the form `#rrggbb`.
 *
 * @public
 */
export interface IGroundColors {
    /** The ground of the page. */
    readonly background: string;
    /** Cards and fields on the page. */
    readonly surface: string;
    /** Set-off areas. */
    readonly sunken: string;
    /** The most strongly set-off area, for example the foot. */
    readonly deep: string;
    /** Running text. */
    readonly text: string;
    /** Headings and emphasis. */
    readonly strong: string;
    /** Secondary text. */
    readonly muted: string;
    /** Lines and frames. */
    readonly border: string;
    /** The surface on which colored text is hardest to read. Colored text is adjusted against it and so stays readable everywhere. */
    readonly contrast: string;
}
