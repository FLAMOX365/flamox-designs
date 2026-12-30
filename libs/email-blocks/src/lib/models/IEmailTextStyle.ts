/** The presentation of stated facts. */
export type EmailFactsStyle = 'GRID' | 'ROWS' | 'BOX' | 'CENTERED' | 'FRAMED' | 'TILES';

/** The measures that all content elements of a design share. */
export interface IEmailTextStyle {
    readonly size: number;
    readonly lineHeight: number;
    /** The weight of values and buttons. */
    readonly strongWeight: number;
    readonly facts: EmailFactsStyle;
    /** The rounding of quiet boxes with soft corners. */
    readonly radius: number;
    /** The rounding of buttons with soft corners. */
    readonly buttonRadius: number;
    readonly isButtonWide: boolean;
    readonly align: 'left' | 'center';
    readonly hasItalicLabels: boolean;
}
