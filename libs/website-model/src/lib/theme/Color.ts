const pattern = /^#[0-9a-f]{6}$/iu;
const minimumContrast = 4.5;

/**
 * An opaque color that can adjust itself until text stays readable.
 *
 * @public
 */
export class Color {
    // #region Fields

    public static readonly white = new Color([255, 255, 255]);
    public static readonly ink = new Color([31, 30, 29]);
    public static readonly black = new Color([0, 0, 0]);
    private readonly _channels: readonly [number, number, number];

    // #endregion

    // #region Ctor

    private constructor(channels: readonly [number, number, number]) {
        this._channels = channels;
    }

    // #endregion

    // #region Properties

    /** The relative luminance as WCAG defines it. */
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
     * @throws A RangeError for any other text, so nothing unchecked reaches a style sheet.
     */
    public static parse(value: string): Color {
        if (!pattern.test(value)) throw new RangeError('A color needs the form #rrggbb.');
        return new Color([1, 3, 5].map((start) => Number.parseInt(value.slice(start, start + 2), 16)) as [number, number, number]);
    }

    /** Calculates the contrast to another color, from 1 to 21. */
    public contrastTo(other: Color): number {
        const [light, dark] = [this.luminance, other.luminance].sort((left, right) => right - left) as [number, number];
        return (light + 0.05) / (dark + 0.05);
    }

    /** Selects white or dark text for this color as background. */
    public textColor(): Color {
        const white = this.contrastTo(Color.white);
        return white >= minimumContrast || white > this.contrastTo(Color.ink) ? Color.white : Color.ink;
    }

    /** Darkens or lightens the color only as far as needed for readable text on the given background. */
    public readableOn(background: Color): Color {
        const target = background.luminance > 0.4 ? 0 : 255;
        for (let step = 0; step <= 25; step++) {
            const candidate = this.mix(target, step * 0.04);
            if (candidate.contrastTo(background) >= minimumContrast) return candidate;
        }
        return target ? Color.white : Color.black;
    }

    /** Adjusts the color only as far as needed so that text on it stays readable. */
    public asSurface(): Color {
        const text = this.textColor();
        return this.contrastTo(text) >= minimumContrast ? this : this.readableOn(text);
    }

    public toString(): string {
        return `#${this._channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
    }

    private mix(target: number, amount: number): Color {
        return new Color(this._channels.map((channel) => Math.round(channel + (target - channel) * amount)) as [number, number, number]);
    }

    // #endregion
}
