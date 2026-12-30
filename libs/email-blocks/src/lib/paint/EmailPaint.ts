// #region Imports

import type { EmailTone } from './IEmailPalette.js';
import type { IEmailScheme } from './IEmailScheme.js';
import type { IEmailTones } from './IEmailTones.js';

// #endregion

/**
 * Turns color roles into inline styles. With a second scheme every colored element also carries role classes, so one style block recolors the whole
 * email on dark devices.
 */
export class EmailPaint {
    // #region Fields

    /**
     * The colors that every mail program shows.
     *
     * @private
     * @readonly
     */
    private readonly _main: IEmailScheme;

    /**
     * The colors for dark devices, or `null` for an email with one fixed appearance.
     *
     * @private
     * @readonly
     */
    private readonly _dark: IEmailScheme | null;

    // #endregion

    // #region Ctor

    /**
     * Creates the paint of one email.
     *
     * @public
     * @param main - The colors that every mail program shows.
     * @param dark - The colors for dark devices.
     */
    public constructor(main: IEmailScheme, dark: IEmailScheme | null = null) {
        this._main = main;
        this._dark = dark;
    }

    // #endregion

    // #region Properties

    /**
     * Whether the email recolors itself on dark devices.
     *
     * @public
     * @readonly
     */
    public get isAdaptive(): boolean {
        return this._dark !== null;
    }

    // #endregion

    // #region Methods

    /**
     * Writes the class and the style attribute of an element.
     *
     * @public
     * @param tones - The color roles of the element.
     * @param css - Further declarations.
     * @param classes - Further classes.
     * @returns The attributes with a leading space, or an empty text.
     */
    public attributes(tones: IEmailTones, css = '', classes = ''): string {
        const { text, fill, border } = tones;
        const roles = this._dark === null ? [] : [text && `t-${text}`, fill && `f-${fill}`, border && `b-${border}`];
        const names = [classes, ...roles].filter(Boolean);
        const styles = [text && `color:${this.color(text)}`, fill && this.fill(fill), css, border && `border-color:${this.color(border)}`].filter(Boolean);
        return `${names.length === 0 ? '' : ` class="${names.join(' ')}"`}${styles.length === 0 ? '' : ` style="${styles.join(';')}"`}`;
    }

    /**
     * Selects the color of a role.
     *
     * @public
     * @param tone - The role.
     * @returns The color that every mail program shows.
     */
    public color(tone: EmailTone): string {
        return this._main.palette[tone];
    }

    /**
     * Writes the rules that recolor the email on dark devices.
     *
     * @public
     * @returns The rules, or an empty text for an email with one fixed appearance.
     */
    public darkRules(): string {
        if (this._dark === null) return '';
        const { palette, brandGradient } = this._dark;
        const roles = (Object.keys(palette) as EmailTone[]).map((tone) => {
            const color = palette[tone];
            const image = (tone === 'brand' ? brandGradient : null) ?? 'none';
            return `.t-${tone}{color:${color}!important}.f-${tone}{background-color:${color}!important;background-image:${image}!important}.b-${tone}{border-color:${color}!important}`;
        });
        return `@media (prefers-color-scheme:dark){${roles.join('')}.logo-main{display:none!important}.logo-light{display:block!important}.logo-plate{background-color:#ffffff!important;padding:12px 16px!important;border-radius:12px!important}}`;
    }

    /**
     * Writes the declarations of a surface.
     *
     * @private
     * @param tone - The role of the surface.
     * @returns The background color and, for the main color, its gradient.
     */
    private fill(tone: EmailTone): string {
        const color = `background-color:${this.color(tone)}`;
        const { brandGradient } = this._main;
        return tone === 'brand' && brandGradient !== null ? `${color};background-image:${brandGradient}` : color;
    }

    // #endregion
}
