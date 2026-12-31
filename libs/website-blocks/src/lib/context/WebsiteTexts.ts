// #region Imports

import { visitorText, visitorTextLanguages, type IFilterRange, type IProduct, type IWebsite, type VisitorText } from '@flamox365/website-model';

// #endregion

type TextValue = string | number;

/** What the scripts say in the browser. A German page carries only the texts in own words, because the keys are German. */
export const browserTexts: readonly VisitorText[] = [
    'Bitte stimme zu, damit wir dir antworten dürfen.',
    'Fülle dieses Feld bitte aus.',
    'Gib eine gültige E-Mail-Adresse ein.',
    'Prüfe deine Eingabe.',
    'Gemerkt',
    'Merken',
    '{0} merken',
    '{0} nicht mehr merken',
    'Merkliste',
    'Merkliste, Einträge: {0}',
    'Vergleich ansehen ({0})',
    'Einzeln auswählen',
    'Auswahl',
    'Standort',
    'Karte',
    'Näher heran',
    'Weiter weg',
    'Alles zeigen',
    'Standorte',
    'Die Karte lädt',
    'Die Karte lässt sich gerade nicht laden.',
    'Noch einmal versuchen',
    'Keine Standorte',
    'Quelle der Karte',
    'Eingabe löschen',
    'Meinen Standort verwenden',
    'Wir suchen deinen Standort …',
    'Deine Postleitzahl ist eingetragen',
    'Dein Standort ist gerade nicht verfügbar. Tipp deine Postleitzahl einfach ein.',
    'Das hat zu lange gedauert. Versuch es noch einmal oder tipp deine Postleitzahl ein.',
    'Zu deinem Standort kennen wir keine Postleitzahl. Tipp sie einfach ein.',
];

/**
 * Everything the blocks write themselves, in the language of the website.
 *
 * @remarks All members are functions of their own, so a block can take out what it needs.
 */
export class WebsiteTexts {
    // #region Fields

    private static readonly _known = new Map<string, WebsiteTexts>();
    /** The language of the website, for example `de`. An unknown language becomes German. */
    public readonly language: string;
    private readonly _own: IWebsite['texts'];
    private readonly _numbers: Intl.NumberFormat;
    private readonly _wholeAmounts: Intl.NumberFormat;
    private readonly _exactAmounts: Intl.NumberFormat;
    private readonly _days: Intl.DateTimeFormat;

    // #endregion

    // #region Ctor

    private constructor(language: string, own?: IWebsite['texts']) {
        this._own = own;
        this.language = visitorTextLanguages.some((translated) => translated === language) ? language : 'de';
        const region = this.language === 'de' ? 'de-DE' : this.language;
        const amounts = { style: 'currency', currency: 'EUR', currencyDisplay: 'narrowSymbol' } as const;
        this._numbers = new Intl.NumberFormat(region, { maximumFractionDigits: 1 });
        this._wholeAmounts = new Intl.NumberFormat(region, { ...amounts, maximumFractionDigits: 0 });
        this._exactAmounts = new Intl.NumberFormat(region, amounts);
        this._days = new Intl.DateTimeFormat(region, { dateStyle: 'long', timeZone: 'UTC' });
    }

    // #endregion

    // #region Properties

    /** What the scripts of a page need as JSON, or nothing when they can use the German texts. */
    public get browserTexts(): string | undefined {
        const texts = browserTexts.map((text) => [text, visitorText(text, this.language, this._own)] as const).filter(([text, words]) => text !== words);
        return texts.length ? JSON.stringify(Object.fromEntries(texts)).replaceAll('<', '\\u003c') : undefined;
    }

    // #endregion

    // #region Methods

    /** Finds the texts of a language, with the own words of a website. */
    public static of(language = 'de', own?: IWebsite['texts']): WebsiteTexts {
        if (own) return new WebsiteTexts(language, own);
        const texts = WebsiteTexts._known.get(language) ?? new WebsiteTexts(language);
        // Only known languages are kept, so foreign values cannot fill the memory.
        if (texts.language === language) WebsiteTexts._known.set(language, texts);
        return texts;
    }

    /** Writes a text and fills in its values. */
    public readonly t = (text: VisitorText, ...values: readonly TextValue[]): string =>
        visitorText(text, this.language, this._own).replace(/\{(\d)\}/gu, (_, index: string) => String(values[Number(index)] ?? ''));

    /** Writes an amount in euros, with cents only when there are some. */
    public readonly formatPrice = (amount: number): string => (Number.isInteger(amount) ? this._wholeAmounts : this._exactAmounts).format(amount);

    /** Writes the price of a product, with "ab" when the visitor can choose something. */
    public readonly productPrice = ({ price, configuration }: IProduct): string => {
        if (price === null) return this.t('Preis auf Anfrage');
        const hasChoices = [...(configuration?.base ?? []), ...(configuration?.options ?? [])].some(({ values }) => values.length > 1);
        return hasChoices ? this.t('ab {0}', this.formatPrice(price)) : this.formatPrice(price);
    };

    /** Writes a technical value. */
    public readonly formatNumber = (value: number): string => this._numbers.format(value);

    /** Writes the power of a product with the range in which it can be heated. */
    public readonly productPower = ({ powerKw, minimumPowerKw, maximumPowerKw }: IProduct): string => {
        const usual = powerKw === null ? '' : `${this.formatNumber(powerKw)} kW`;
        if (typeof minimumPowerKw !== 'number' || typeof maximumPowerKw !== 'number') return usual;
        const range = this.t('{0} bis {1}', this.formatNumber(minimumPowerKw), `${this.formatNumber(maximumPowerKw)} kW`);
        return usual ? `${usual} (${range})` : range;
    };

    /** Writes a range visitors can filter by, for example `Über 5 bis 7 kW`. */
    public readonly formatRange = ({ from, to, unit }: IFilterRange): string => {
        const lower = from === undefined ? '' : this.formatNumber(from);
        const upper = to === undefined ? '' : `${this.formatNumber(to)} ${unit}`;
        const text = !lower ? this.t('bis {0}', upper) : upper ? this.t('über {0} bis {1}', lower, upper) : this.t('über {0}', `${lower} ${unit}`);
        return text.charAt(0).toLocaleUpperCase(this.language) + text.slice(1);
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
