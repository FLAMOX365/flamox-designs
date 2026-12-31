import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/** The names of the labels of one component. */
type LabelName<TIntl> = Exclude<{ [TName in keyof TIntl]: TIntl[TName] extends string ? TName : never }[keyof TIntl], 'locale'> & string;

/** The names of the components in a collection. */
type ComponentName<TCollection> = Exclude<keyof TCollection, keyof IntlCollection> & string;

/**
 * Names a label of a collection by its component, for example `enquiry.send`.
 *
 * @public
 */
export type IntlLabel<TCollection extends IntlCollection> = {
    [TName in ComponentName<TCollection>]: TCollection[TName] extends ElementIntlBase ? `${TName}.${LabelName<TCollection[TName]>}` : never;
}[ComponentName<TCollection>];

/**
 * The labels of all components of a medium. Every component has its own class with English labels; applications assign their translations.
 *
 * @public
 */
export abstract class IntlCollection {
    // #region Properties

    /** The language for labels, numbers and days, for example `de`. */
    public get locale(): string {
        return this.components[0]?.[1].locale ?? 'en';
    }

    public set locale(locale: string) {
        for (const [, intl] of this.components) intl.locale = locale;
    }

    /** Every label with its current text. */
    public get labels(): Readonly<Record<IntlLabel<this>, string>> {
        return Object.fromEntries(
            this.components.flatMap(([component, intl]) => labelsOf(intl).map(([label, text]) => [`${component}.${label}`, text])),
        ) as Record<IntlLabel<this>, string>;
    }

    private get components(): readonly (readonly [string, ElementIntlBase])[] {
        return Object.entries(this).filter((entry): entry is [string, ElementIntlBase] => entry[1] instanceof ElementIntlBase);
    }

    // #endregion

    // #region Methods

    /**
     * Replaces labels, for example by translations or by own words.
     *
     * @param labels - The new texts by label. Unknown labels and blank texts change nothing.
     */
    public assign(labels: Readonly<Partial<Record<string, string>>>): this {
        for (const [component, intl] of this.components) {
            for (const [label] of labelsOf(intl)) {
                const text = labels[`${component}.${label}`];
                if (text?.trim()) Object.assign(intl, { [label]: text });
            }
        }
        return this;
    }

    /**
     * Replaces every label by its translation. Own words of an organization are assigned afterwards.
     *
     * @param translate - Returns the text of a label. A blank text keeps the English one.
     */
    public translate(translate: (label: string) => string): this {
        return this.assign(Object.fromEntries(Object.keys(this.labels).map((label) => [label, translate(label)])));
    }

    // #endregion
}

function labelsOf(intl: ElementIntlBase): [string, string][] {
    return Object.entries(intl).filter((entry): entry is [string, string] => typeof entry[1] === 'string' && !entry[0].startsWith('_'));
}
