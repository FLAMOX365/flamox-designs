/**
 * A short fact below the opening image, for example today's opening hours.
 *
 * @public
 */
export interface IQuickFact {
    readonly icon: 'clock' | 'call' | 'calendarDay';
    readonly title: string;
    readonly text: string;
    /** A destination as `WebsiteTarget` describes it. */
    readonly target?: string;
}
