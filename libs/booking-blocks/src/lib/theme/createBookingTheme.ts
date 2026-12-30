// #region Imports

import type { BookingDesignSettings } from '@flamox365/booking-model';
import { cornerOptions, createDesignColors, findDesignOption, findFont, headingStyle } from '@flamox365/design-model';
import { JoyThemeGeneratorStrategy, type CssColor, type ITheme } from '@pixel-brewery/mosaik-themes';

// #endregion

const generator = new JoyThemeGeneratorStrategy();
const color = (value: string): CssColor => value as CssColor;

/** The shades of a color. The filled surface has exactly the chosen color, and every text on it and in it is readable. */
function createPalette(surface: string, textOnSurface: string, text: string, scheme: 'light' | 'dark') {
    return { ...generator.generatePalette(color(surface), scheme), 0: color(textOnSurface), 500: color(surface), 600: color(text), 700: color(text) };
}

/**
 * Applies the look of a design to the theme of the application: ground, both colors, fonts and corners.
 *
 * @private
 * @param theme - The theme of the application.
 * @param settings - The look of the page.
 * @param organizationColor - The color of the organization.
 * @returns The theme of the page.
 */
export function createBookingTheme(theme: ITheme, settings: BookingDesignSettings, organizationColor?: string | null): ITheme {
    const light = createLookColors(theme, settings, 'light', organizationColor);
    const dark = createLookColors(theme, settings, 'dark', organizationColor);
    const fontFamily = findFont(settings.textFont).family;
    return {
        ...theme,
        scheme: { ...theme.scheme, light: light.scheme, dark: dark.scheme },
        palette: { ...theme.palette, light: light.palette, dark: dark.palette },
        fontFamily,
        typography: createTypography(theme, settings.headingFont, fontFamily),
        layout: { ...theme.layout, radius: `${findDesignOption(cornerOptions, settings.corners).radius}px` },
    };
}

function createLookColors(theme: ITheme, settings: BookingDesignSettings, scheme: 'light' | 'dark', organizationColor?: string | null) {
    const colors = createDesignColors(settings, scheme, organizationColor);
    return {
        scheme: {
            ...theme.scheme[scheme],
            background: color(colors.background),
            surface: color(colors.surface),
            foreground: color(colors.text),
            lowlight: color(colors.muted),
            highlight: color(colors.border),
        },
        palette: {
            ...theme.palette[scheme],
            primary: createPalette(colors.main, colors.onMain, colors.mainText, scheme),
            secondary: createPalette(colors.second, colors.onSecond, colors.secondText, scheme),
        },
    };
}

/** Every typography style carries its own font, so all of them follow the choice. Text stands without extra letter spacing as on the website. */
function createTypography(theme: ITheme, headingFont: string, textFamily: string): ITheme['typography'] {
    const headingFamily = findFont(headingFont).family;
    const { weight } = headingStyle(headingFont);
    return Object.fromEntries(
        Object.entries(theme.typography).map(([name, style]) => [
            name,
            name.startsWith('headline')
                ? { ...style, fontFamily: headingFamily, fontWeight: String(weight) }
                : { ...style, fontFamily: textFamily, letterSpacing: '0px' },
        ]),
    ) as ITheme['typography'];
}

/**
 * Translates the choice between light and dark.
 *
 * @private
 * @param appearance - The choice of the organization.
 * @returns The mode of the theme; `null` follows the device of the visitor.
 */
export function readThemeMode(appearance: string): 'light' | 'dark' | null {
    return appearance === 'light' || appearance === 'dark' ? appearance : null;
}
