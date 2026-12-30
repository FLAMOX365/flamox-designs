/** The color roles of an email, each with a color in the form `#rrggbb`. Every colored element names a role instead of a color. */
export interface IEmailPalette {
    /** The area around the message. */
    readonly ground: string;
    readonly card: string;
    /** The surface of the areas below the message. */
    readonly panel: string;
    /** A quiet box inside the message. */
    readonly tint: string;
    readonly line: string;
    /** Running text. */
    readonly text: string;
    /** Emphasis, for example the value of a fact. */
    readonly strong: string;
    readonly title: string;
    readonly mute: string;
    readonly link: string;
    /** Surfaces in the main color. */
    readonly brand: string;
    readonly onBrand: string;
    /** The dark surface around a picture, as on the website. */
    readonly night: string;
    readonly onNight: string;
    /** Surfaces and decorations in the second color. */
    readonly second: string;
    /** Small labels above other text, in the second color. */
    readonly accent: string;
}

/** The name of a color role. */
export type EmailTone = keyof IEmailPalette;
