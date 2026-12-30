const pattern = /^#[0-9a-f]{6}$/iu;
const shortPattern = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/iu;
const minimumContrast = 4.5;

/**
 * An opaque color that can adjust itself until text stays readable.
 *
 * @public
 */
export class Color {
    // #region Fields

    /**
     * Pure white.
     *
     * @public
     * @readonly
     */
    public static readonly white = new Color([255, 255, 255]);

    /**
     * The dark text on light backgrounds.
     *
     * @public
     * @readonly
     */
    public static readonly ink = new Color([31, 30, 29]);

    /**
     * Pure black.
     *
     * @public
     * @readonly
     */
    public static readonly black = new Color([0, 0, 0]);

    /**
     * The red, green and blue value.
     *
     * @private
     * @readonly
     */
    private readonly _channels: readonly [number, number, number];

    // #endregion

    // #region Ctor

    /**
     * Creates a color from checked channels.
     *
     * @private
     * @param channels - The red, green and blue value, each from 0 to 255.
     */
    private constructor(channels: readonly [number, number, number]) {
        this._channels = channels;
    }

    // #endregion

    // #region Properties

    /**
     * The red, green and blue value, each from 0 to 255.
     *
     * @public
     * @readonly
     */
    public get channels(): readonly [number, number, number] {
        return this._channels;
    }

    /**
     * The relative luminance as WCAG defines it.
     *
     * @public
     * @readonly
     */
    public get luminance(): number {
        const [red, green, blue] = this._channels.map((channel) => {
            const value = channel / 255;
            return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
        }) as [number, number, number];
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    }

    // #endregion

    // #region Methods

    /**
     * Reads a color in the form `#rrggbb`.
     *
     * @public
     * @param value - The text of the color.
     * @returns The color.
     * @throws A RangeError for any other text, so nothing unchecked reaches a style sheet.
     */
    public static parse(value: string): Color {
        if (!pattern.test(value)) throw new RangeError('A color needs the form #rrggbb.');
        return new Color([1, 3, 5].map((start) => Number.parseInt(value.slice(start, start + 2), 16)) as [number, number, number]);
    }

    /**
     * Reads a stored color with three or six digits.
     *
     * @public
     * @param value - The stored text.
     * @returns The color. Anything else counts as "no color".
     */
    public static read(value: string | null | undefined): Color | null {
        const digits = shortPattern.exec(value?.trim() ?? '')?.[1];
        if (digits === undefined) return null;
        return Color.parse(`#${digits.length === 3 ? [...digits].map((digit) => digit + digit).join('') : digits}`);
    }

    /**
     * Calculates the contrast to another color.
     *
     * @public
     * @param other - The color beside this one.
     * @returns The contrast from 1 to 21.
     */
    public contrastTo(other: Color): number {
        const [light, dark] = [this.luminance, other.luminance].sort((left, right) => right - left) as [number, number];
        return (light + 0.05) / (dark + 0.05);
    }

    /**
     * Mixes a share of another color into this one.
     *
     * @public
     * @param other - The color to add.
     * @param share - Its share from 0 to 1.
     * @returns The mixed color.
     */
    public mix(other: Color, share: number): Color {
        return this.map((channel, index) => channel + ((other._channels[index] as number) - channel) * share);
    }

    /**
     * Selects white or dark text for this color as background.
     *
     * @public
     * @returns The better readable text color.
     */
    public textColor(): Color {
        const white = this.contrastTo(Color.white);
        return white >= minimumContrast || white > this.contrastTo(Color.ink) ? Color.white : Color.ink;
    }

    /**
     * Darkens or lightens the color only as far as needed.
     *
     * @public
     * @param background - The color behind the text.
     * @param contrast - The required contrast. Readable text needs 4.5.
     * @returns The nearest color with that contrast.
     */
    public readableOn(background: Color, contrast = minimumContrast): Color {
        const target = background.luminance > 0.4 ? Color.black : Color.white;
        for (let step = 0; step < 25; step++) {
            const candidate = this.mix(target, step * 0.04);
            if (candidate.contrastTo(background) >= contrast) return candidate;
        }
        return target;
    }

    /**
     * Selects three colors of a gradient around this color.
     *
     * @public
     * @param text - The color of the text on the gradient.
     * @returns Three colors on which the text stays readable.
     */
    public gradient(text: Color = this.textColor()): readonly [deep: Color, middle: Color, bright: Color] {
        return [this.mix(Color.black, 0.34).readableOn(text), this, this.warmer().readableOn(text)];
    }

    /**
     * Adjusts the color only as far as needed so that text on it stays readable.
     *
     * @public
     * @returns The color of the surface.
     */
    public asSurface(): Color {
        const text = this.textColor();
        return this.contrastTo(text) >= minimumContrast ? this : this.readableOn(text);
    }

    /**
     * Writes the color for a style sheet.
     *
     * @public
     * @returns The color in the form `#rrggbb` with small letters.
     */
    public toString(): string {
        return `#${this._channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
    }

    /**
     * Lifts the second strongest channel, so red turns towards orange and blue towards turquoise.
     *
     * @private
     * @returns The brighter color.
     */
    private warmer(): Color {
        const [, middle, peak] = [...this._channels].sort((left, right) => left - right) as [number, number, number];
        return this.map((channel) => {
            if (channel === peak) return channel * 1.24 + 6;
            return channel === middle ? channel + (peak - channel) * 0.34 : channel * 1.1;
        });
    }

    /**
     * Changes every channel and keeps it between 0 and 255.
     *
     * @private
     * @param change - Calculates the new value of one channel.
     * @returns The new color.
     */
    private map(change: (channel: number, index: number) => number): Color {
        return new Color(this._channels.map((channel, index) => Math.round(Math.min(255, Math.max(0, change(channel, index))))) as [number, number, number]);
    }

    // #endregion
}
