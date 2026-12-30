/** How one kind of text is set. */
export interface IEmailTypeface {
    /** The font with the installed ones that replace it. */
    readonly stack: string;
    /** The letter spacing relative to the font size. */
    readonly tracking: number;
    /** The spacing for a size in pixels; small headings keep almost their natural one. */
    readonly trackingAt: (size: number) => number;
    readonly weight: number;
}
