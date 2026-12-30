// #region Imports

import {
    cornerOptions,
    createDesignColors,
    findDesignOption,
    findFont,
    headingStyle,
    spacingOptions,
    type FontId,
    type IDesignColors,
} from '@flamox365/design-model';
import type { IWebsiteSettings } from './IWebsiteSettings.js';

// #endregion

type Pair = readonly [light: string, dark: string];

/** The style sheet variables of a ground. `base.css` already holds those of the neutral one. */
const groundVariables = {
    background: 'background',
    surface: 'surface',
    'surface-sunken': 'sunken',
    'surface-deep': 'deep',
    text: 'text',
    'text-strong': 'strong',
    'text-muted': 'muted',
    border: 'border',
} as const satisfies Readonly<Record<string, keyof IDesignColors>>;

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
        const used = [findFont(this._settings.headingFont), findFont(this._settings.textFont)].filter((font) => !font.system);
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
        const light = createDesignColors(settings, 'light');
        const dark = createDesignColors(settings, 'dark');
        const heading = headingStyle(settings.headingFont);
        const pair = (name: keyof IDesignColors) => this.pair([light[name], dark[name]]);
        const ground = settings.ground === 'neutral' ? [] : Object.entries(groundVariables).map(([variable, name]) => [variable, pair(name)]);
        return {
            ...Object.fromEntries(ground),
            'title-color': `var(${settings.headingColor === 'main' ? '--main-text' : '--text-strong'})`,
            'heading-weight': String(heading.weight),
            'heading-tracking': `${heading.tracking}em`,
            main: light.main,
            'on-main': light.onMain,
            'main-text': pair('mainText'),
            second: light.second,
            'on-second': light.onSecond,
            'second-text': pair('secondText'),
            'heading-font': findFont(settings.headingFont).family,
            'text-font': findFont(settings.textFont).family,
            radius: `${findDesignOption(cornerOptions, settings.corners).radius}px`,
            spacing: String(findDesignOption(spacingOptions, settings.spacing).factor),
        };
    }

    // #endregion

    // #region Methods

    private pair([light, dark]: Pair): string {
        return `light-dark(${light},${dark})`;
    }

    // #endregion
}
