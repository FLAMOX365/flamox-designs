/** What sets an area apart: a filled card, a framed card, a line above it, or nothing because the design draws the surface itself. */
export type EmailAreaSurface = 'FILLED' | 'FRAMED' | 'LINE' | 'PLAIN';

/** The look of the areas below the message. */
export interface IEmailAreaStyle {
    readonly width: number;
    readonly surface: EmailAreaSurface;
    /** The rounding of a card with soft corners. */
    readonly radius: number;
    readonly padding: string;
    readonly gap: number;
    readonly spaceAbove: number;
    readonly headingSize: number;
    readonly textSize: number;
    readonly align: 'left' | 'center';
    /** Whether a line in the second color stands beside the comment of a customer. */
    readonly hasQuoteLine: boolean;
}
