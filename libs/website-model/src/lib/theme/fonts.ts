/**
 * A checked font. Every font ships with the website, no visitor data goes to a font service.
 *
 * @public
 */
export interface IFont {
    readonly id: FontId;
    readonly name: string;
    /** The complete `font-family` value. */
    readonly family: string;
    readonly serif: boolean;
    /** Every device has the font, so nothing needs to load. */
    readonly system: boolean;
}

/**
 * The identifier of a font.
 *
 * @public
 */
export type FontId =
    | 'inter'
    | 'manrope'
    | 'dm-sans'
    | 'outfit'
    | 'archivo'
    | 'bricolage-grotesque'
    | 'plus-jakarta-sans'
    | 'newsreader'
    | 'source-serif-4'
    | 'georgia'
    | 'arial';

const web = (id: FontId, name: string, serif = false): IFont => ({
    id,
    name,
    family: `'${name} Variable', ${serif ? "Georgia, 'Times New Roman', serif" : 'system-ui, sans-serif'}`,
    serif,
    system: false,
});

/**
 * Every available font.
 *
 * @public
 */
export const fonts: readonly IFont[] = Object.freeze([
    web('inter', 'Inter'),
    web('manrope', 'Manrope'),
    web('dm-sans', 'DM Sans'),
    web('outfit', 'Outfit'),
    web('archivo', 'Archivo'),
    web('bricolage-grotesque', 'Bricolage Grotesque'),
    web('plus-jakarta-sans', 'Plus Jakarta Sans'),
    web('newsreader', 'Newsreader', true),
    web('source-serif-4', 'Source Serif 4', true),
    { id: 'georgia', name: 'Georgia', family: "Georgia, 'Times New Roman', serif", serif: true, system: true },
    { id: 'arial', name: 'Arial', family: 'Arial, Helvetica, sans-serif', serif: false, system: true },
]);
