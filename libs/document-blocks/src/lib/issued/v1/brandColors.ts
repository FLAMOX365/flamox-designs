const MINIMUM_TEXT_CONTRAST = 4.5;
const STEP = 0.04;

type Channels = readonly [number, number, number];

/**
 * Normalizes a stored color to `#RRGGBB`; anything else counts as "no color".
 *
 * @public
 * @param value - The text.
 * @returns The color, or `null` for anything else.
 */
export function normalizeHexColor(value: string | null | undefined): string | null {
    const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/iu.exec(value?.trim() ?? '')?.[1];
    if (hex === undefined) {
        return null;
    }
    return `#${hex.length === 3 ? [...hex].map((digit) => digit + digit).join('') : hex}`.toUpperCase();
}

/**
 * Mixes `share` of the second color into the first one.
 *
 * @public
 * @param color - The color.
 * @param other - The color to add.
 * @param share - Its share from 0 to 1.
 * @returns The text.
 */
export function mixColors(color: string, other: string, share: number): string {
    const from = channels(color);
    const to = channels(other);
    return toHex([0, 1, 2].map((index) => from[index] + (to[index] - from[index]) * share) as unknown as Channels);
}

/**
 * WCAG contrast ratio of two colors.
 *
 * @public
 * @param first - One color.
 * @param second - The other color.
 * @returns The ratio from 1 to 21.
 */
export function contrastOf(first: string, second: string): number {
    const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];
    return (light + 0.05) / (dark + 0.05);
}

/**
 * White where it is readable on the color, otherwise nearly black.
 *
 * @public
 * @param color - The color.
 * @returns The text.
 */
export function readableTextOn(color: string): string {
    return contrastOf('#FFFFFF', color) >= MINIMUM_TEXT_CONTRAST ? '#FFFFFF' : '#111111';
}

/**
 * Moves a color towards black or white until it is clearly visible on the surface, and otherwise keeps it.
 *
 * @public
 * @param color - The color.
 * @param surface - The color behind it.
 * @param minimum - The required contrast.
 * @returns The text.
 */
export function visibleOn(color: string, surface: string, minimum: number = MINIMUM_TEXT_CONTRAST): string {
    const target = luminance(surface) > 0.4 ? '#000000' : '#FFFFFF';
    for (let share = 0; share < 1; share += STEP) {
        const candidate = mixColors(color, target, share);
        if (contrastOf(candidate, surface) >= minimum) {
            return candidate;
        }
    }
    return target;
}

/**
 * Three colors of a gradient around a color on which the given text color stays readable everywhere.
 *
 * @public
 * @param color - The color.
 * @param textColor - The color of the text on the gradient.
 * @returns The colors from the start to the end.
 */
export function brandGradientStops(color: string, textColor: string): readonly [string, string, string] {
    return [visibleOn(mixColors(color, '#000000', 0.34), textColor), color, visibleOn(shiftWarm(color), textColor)];
}

function shiftWarm(color: string): string {
    const [red, green, blue] = channels(color);
    const peak = Math.max(red, green, blue);
    // Lifts the second strongest channel, so red turns towards orange and blue towards turquoise.
    const middle = [red, green, blue].sort((a, b) => a - b)[1];
    const lift = (value: number): number => (value === peak ? Math.min(255, value * 1.24 + 6) : value === middle ? value + (peak - value) * 0.34 : value * 1.1);
    return toHex([lift(red), lift(green), lift(blue)]);
}

function channels(color: string): Channels {
    return [1, 3, 5].map((start) => Number.parseInt(color.slice(start, start + 2), 16)) as unknown as Channels;
}

function toHex(values: Channels): string {
    return `#${values
        .map((value) =>
            Math.round(Math.min(255, Math.max(0, value)))
                .toString(16)
                .padStart(2, '0'),
        )
        .join('')}`.toUpperCase();
}

function luminance(color: string): number {
    const [red, green, blue] = channels(color).map((value) => {
        const channel = value / 255;
        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
