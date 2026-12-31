// #region Imports

import { formatLabel, type IFilterRange, type IProduct, type WebsiteIntl } from '@flamox365/website-model';

// #endregion

/**
 * Writes prices, numbers and days in the language of the website.
 *
 * @remarks All members are functions of their own, so a block can take out what it needs.
 */
export class WebsiteTexts {
    // #region Fields

    private readonly _intl: WebsiteIntl;
    private readonly _numbers: Intl.NumberFormat;
    private readonly _wholeAmounts: Intl.NumberFormat;
    private readonly _exactAmounts: Intl.NumberFormat;
    private readonly _days: Intl.DateTimeFormat;

    // #endregion

    // #region Ctor

    constructor(intl: WebsiteIntl) {
        this._intl = intl;
        const { locale } = intl;
        const amounts = { style: 'currency', currency: 'EUR', currencyDisplay: 'narrowSymbol' } as const;
        this._numbers = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
        this._wholeAmounts = new Intl.NumberFormat(locale, { ...amounts, maximumFractionDigits: 0 });
        this._exactAmounts = new Intl.NumberFormat(locale, amounts);
        this._days = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });
    }

    // #endregion

    // #region Methods

    /** Writes an amount in euros, with cents only when there are some. */
    public readonly formatPrice = (amount: number): string => (Number.isInteger(amount) ? this._wholeAmounts : this._exactAmounts).format(amount);

    /** Writes the price of a product, with "from" when the visitor can choose something. */
    public readonly productPrice = ({ price, configuration }: IProduct): string => {
        const { from, onRequest } = this._intl.productPrice;
        if (price === null) return onRequest;
        const hasChoices = [...(configuration?.base ?? []), ...(configuration?.options ?? [])].some(({ values }) => values.length > 1);
        return hasChoices ? formatLabel(from, this.formatPrice(price)) : this.formatPrice(price);
    };

    /** Writes a technical value. */
    public readonly formatNumber = (value: number): string => this._numbers.format(value);

    /** Writes the power of a product with the range in which it can be heated. */
    public readonly productPower = ({ powerKw, minimumPowerKw, maximumPowerKw }: IProduct): string => {
        const usual = powerKw === null ? '' : `${this.formatNumber(powerKw)} kW`;
        if (typeof minimumPowerKw !== 'number' || typeof maximumPowerKw !== 'number') return usual;
        const range = formatLabel(this._intl.range.fromTo, this.formatNumber(minimumPowerKw), `${this.formatNumber(maximumPowerKw)} kW`);
        return usual ? `${usual} (${range})` : range;
    };

    /** Writes a range visitors can filter by, for example `Over 5 to 7 kW`. */
    public readonly formatRange = ({ from, to, unit }: IFilterRange): string => {
        const { over, overTo, upTo } = this._intl.range;
        const lower = from === undefined ? '' : this.formatNumber(from);
        const upper = to === undefined ? '' : `${this.formatNumber(to)} ${unit}`;
        const text = !lower ? formatLabel(upTo, upper) : upper ? formatLabel(overTo, lower, upper) : formatLabel(over, `${lower} ${unit}`);
        return text.charAt(0).toLocaleUpperCase(this._intl.locale) + text.slice(1);
    };

    /** Writes a day like `2026-12-24` in words. */
    public readonly formatDay = (day: string): string => this._days.format(new Date(`${day}T00:00:00Z`));

    /** Writes the known dimensions of a product, or nothing without any. */
    public readonly productSize = ({ width, height, depth }: IProduct): string => {
        const known = [width, height, depth].filter((value) => value !== null);
        return known.length === 3 ? `${known.map(this.formatNumber).join(' × ')} cm` : '';
    };

    // #endregion
}
