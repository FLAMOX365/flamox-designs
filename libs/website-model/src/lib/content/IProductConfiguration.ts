import type { IImage, ITechnicalValues } from './records.js';

/**
 * Something a visitor chooses, for example the color.
 *
 * @public
 */
export interface IProductChoice {
    readonly key: string;
    readonly label: string;
    readonly values: readonly {
        readonly key: string;
        readonly label: string;
        /** The net surcharge in euros. */
        readonly surcharge: number;
        /** The color in the form `#rrggbb`. */
        readonly color?: string;
        /** A picture of the material. It replaces the color. */
        readonly image?: IImage;
    }[];
}

/**
 * What else must be chosen. An empty list of values accepts every value.
 *
 * @public
 */
export interface IProductRequirement {
    readonly choice: string | null;
    readonly values: readonly string[];
}

/**
 * One value per choice, by the keys of both.
 *
 * @public
 */
export interface IProductSelection {
    readonly base: Readonly<Record<string, string>>;
    readonly options: Readonly<Record<string, string>>;
}

/**
 * The choices, net list prices and rules of a product. A page can price every selection without asking anybody.
 *
 * @public
 */
export interface IProductConfiguration {
    readonly vatRatePercent: number;
    readonly base: readonly IProductChoice[];
    readonly options: readonly IProductChoice[];
    /** Prices by basic choices, with the technical values that differ from the product. The most precise match counts. */
    readonly basePrices: readonly {
        readonly matches: Readonly<Record<string, string>>;
        readonly price: number;
        readonly technical?: Partial<ITechnicalValues>;
    }[];
    readonly rules: readonly {
        readonly base: Readonly<Record<string, readonly string[]>>;
        readonly options: Readonly<Record<string, readonly string[]>>;
        readonly all: readonly IProductRequirement[];
        readonly any: readonly IProductRequirement[];
        /** Replaces the sum of all surcharges. */
        readonly surcharge: number | null;
    }[];
    /** The only combinations that exist, or `null` when the rules alone decide. */
    readonly combinations: readonly IProductSelection[] | null;
    /** Images that belong to certain values, by the keys of choice and value. */
    readonly images: readonly { readonly matches: Readonly<Record<string, string>>; readonly image: IImage }[];
}
