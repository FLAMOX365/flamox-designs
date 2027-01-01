/**
 * A short fact below the opening image, for example today's opening hours.
 *
 * @public
 */
export interface IQuickFact {
    readonly icon: 'clock' | 'call' | 'calendarDay';
    /** Without an own title or text the website uses the words of `QuickFactsIntl` for the icon. */
    readonly title?: string;
    readonly text?: string;
    /** A destination as `WebsiteTarget` describes it. */
    readonly target?: string;
}
