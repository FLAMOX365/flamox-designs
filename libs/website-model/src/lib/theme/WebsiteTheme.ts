// #region Imports

import { Color } from './Color.js';
import { fonts, type FontId, type IFont } from './fonts.js';
import type { IWebsiteSettings } from './IWebsiteSettings.js';

// #endregion

type Pair = readonly [light: string, dark: string];

const grounds: Readonly<Record<IWebsiteSettings['ground'], { readonly surfaces: Pair; readonly variables: Readonly<Record<string, Pair>> }>> = {
    neutral: { surfaces: ['#f4f2ef', '#313131'], variables: {} },
    warm: {
        surfaces: ['#e9dac4', '#2f2924'],
        variables: {
            background: ['#fffbf4', '#25201c'],
            surface: ['#fffbf4', '#2f2924'],
            'surface-sunken': ['#f2e7d6', '#1d1916'],
            'surface-deep': ['#e9dac4', '#181411'],
            text: ['#3a2d25', '#eee7df'],
            'text-strong': ['#3a2d25', '#ffffff'],
            'text-muted': ['#625549', '#beb3a8'],
            border: ['#d7c7b1', '#4a4038'],
        },
    },
    cool: {
        surfaces: ['#dde4ec', '#313131'],
        variables: {
            background: ['#fbfcfe', '#22262b'],
            surface: ['#ffffff', '#2b3036'],
            'surface-sunken': ['#eef2f6', '#1b1e22'],
            'surface-deep': ['#dde4ec', '#16191c'],
            text: ['#313a44', '#e8ecf0'],
            'text-strong': ['#1b232c', '#ffffff'],
            'text-muted': ['#566370', '#adb6bf'],
            border: ['#d3dbe3', '#434a52'],
        },
    },
};
const corners = { square: 0, soft: 8, round: 18 } as const;
const spacing = { tight: 0.76, normal: 1, wide: 1.28 } as const;

/**
 * Turns the chosen look into style sheet variables and keeps every text readable.
 *
 * @public
 */
export class WebsiteTheme {
    // #region Fields

    private readonly _settings: IWebsiteSettings;

    // #endregion

    // #region Ctor

    constructor(settings: IWebsiteSettings) {
        this._settings = settings;
    }

    // #endregion

    // #region Properties

    /** The web fonts that the website has to load. */
    public get webFonts(): readonly FontId[] {
        const used = [this.font(this._settings.headingFont), this.font(this._settings.textFont)].filter((font) => !font.system);
        return [...new Set(used.map((font) => font.id))];
    }

    /** The complete `:root` rule. It contains only checked values. */
    public get styleSheet(): string {
        const declarations = Object.entries(this.variables).map(([name, value]) => `--${name}:${value}`);
        const scheme = this._settings.appearance === 'system' ? 'light dark' : this._settings.appearance;
        return `:root{color-scheme:${scheme};${declarations.join(';')}}`;
    }

    /** Every variable without its leading dashes. */
    public get variables(): Readonly<Record<string, string>> {
        const settings = this._settings;
        const ground = grounds[settings.ground];
        const heading = this.font(settings.headingFont);
        const main = Color.parse(settings.mainColor);
        const second = Color.parse(settings.secondColor);
        const mainSurface = main.asSurface();
        const secondSurface = second.asSurface();
        const surfaces = ground.surfaces.map((surface) => Color.parse(surface)) as [Color, Color];
        const readable = (color: Color) => this.pair([color.readableOn(surfaces[0]).toString(), color.readableOn(surfaces[1]).toString()]);
        return {
            ...Object.fromEntries(Object.entries(ground.variables).map(([name, pair]) => [name, this.pair(pair)])),
            'title-color': `var(${settings.headingColor === 'main' ? '--main-text' : '--text-strong'})`,
            'heading-weight': heading.serif ? '400' : '600',
            'heading-tracking': heading.serif ? '-.043em' : '-.022em',
            main: mainSurface.toString(),
            'on-main': mainSurface.textColor().toString(),
            'main-text': readable(main),
            second: secondSurface.toString(),
            'on-second': secondSurface.textColor().toString(),
            'second-text': readable(second),
            'heading-font': heading.family,
            'text-font': this.font(settings.textFont).family,
            radius: `${corners[settings.corners]}px`,
            spacing: String(spacing[settings.spacing]),
        };
    }

    // #endregion

    // #region Methods

    private pair([light, dark]: Pair): string {
        return `light-dark(${light},${dark})`;
    }

    private font(id: FontId): IFont {
        const font = fonts.find((candidate) => candidate.id === id);
        if (!font) throw new RangeError(`Unknown font: ${id}.`);
        return font;
    }

    // #endregion
}
