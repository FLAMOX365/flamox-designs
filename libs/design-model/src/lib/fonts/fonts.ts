// #region Imports

import type { IFont } from './IFont.js';

// #endregion

type Traits = Partial<Pick<IFont, 'serif' | 'italic' | 'cyrillic'>>;

const web = <const TId extends string>(
    id: TId,
    name: string,
    description: string,
    { serif = false, italic = false, cyrillic = false }: Traits = {},
): IFont<TId> => ({
    id,
    name,
    family: `'${name} Variable', '${name}', ${serif ? "Georgia, 'Times New Roman', serif" : 'system-ui, sans-serif'}`,
    serif,
    system: false,
    italic,
    cyrillic,
    description,
});
const system = <const TId extends string>(id: TId, name: string, family: string, serif: boolean, description: string): IFont<TId> => ({
    id,
    name,
    family,
    serif,
    system: true,
    italic: true,
    cyrillic: true,
    description,
});

const directory = [
    web('inter', 'Inter', 'clean, neutral and modern', { cyrillic: true }),
    web('manrope', 'Manrope', 'clean and modern', { cyrillic: true }),
    web('dm-sans', 'DM Sans', 'clean, modern and a little round'),
    web('outfit', 'Outfit', 'geometric and friendly'),
    web('archivo', 'Archivo', 'strict and technical'),
    web('bricolage-grotesque', 'Bricolage Grotesque', 'full of character'),
    web('plus-jakarta-sans', 'Plus Jakarta Sans', 'clean, modern and open'),
    web('nunito', 'Nunito', 'soft, round and friendly', { cyrillic: true }),
    web('newsreader', 'Newsreader', 'an editorial serif for a premium feel', { serif: true, italic: true }),
    web('source-serif-4', 'Source Serif 4', 'a calm serif for a traditional feel', { serif: true, italic: true, cyrillic: true }),
    system('georgia', 'Georgia', "Georgia, 'Times New Roman', serif", true, 'a classic serif that every device has'),
    system('arial', 'Arial', 'Arial, Helvetica, sans-serif', false, 'plain, every device has it'),
] as const;

/**
 * The identifier of a font.
 *
 * @public
 */
export type FontId = (typeof directory)[number]['id'];

/**
 * The identifier of a font that ships with the packages.
 *
 * @public
 */
export type ShippedFontId = Exclude<FontId, 'georgia' | 'arial'>;

/**
 * Every available font.
 *
 * @public
 */
export const fonts: readonly IFont<FontId>[] = Object.freeze([...directory]);

/**
 * The fonts that ship with the packages. A PDF offers only these.
 *
 * @public
 */
export const shippedFonts = Object.freeze(directory.filter(({ system }) => !system)) as unknown as readonly IFont<ShippedFontId>[];

/**
 * The font of everything that has no own one.
 *
 * @public
 */
export const defaultFont: IFont<ShippedFontId> = shippedFonts[0] as IFont<ShippedFontId>;

/**
 * Checks a stored or submitted value.
 *
 * @public
 * @param value - Any value.
 * @returns Whether the value names a font.
 */
export function isFontId(value: unknown): value is FontId {
    return fonts.some(({ id }) => id === value);
}

/**
 * Finds a font by its identifier.
 *
 * @public
 * @param id - A stored identifier.
 * @returns The font.
 * @throws A RangeError for an unknown identifier.
 */
export function findFont(id: string): IFont<FontId> {
    const font = fonts.find((candidate) => candidate.id === id);
    if (!font) throw new RangeError(`Unknown font: ${id}.`);
    return font;
}
