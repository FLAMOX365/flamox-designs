// #region Imports

import type { IProductChoice, IProductConfiguration, IProductRequirement, IProductSelection } from './IProductConfiguration.js';
import type { IImage, ITechnicalValues } from './records.js';

// #endregion

type Rule = IProductConfiguration['rules'][number];
const maximumRepairs = 20;

/**
 * Prices the selection of a visitor by the same rules as the catalog.
 *
 * @public
 */
export class ProductConfigurator {
    // #region Fields

    public readonly configuration: IProductConfiguration;

    // #endregion

    // #region Ctor

    constructor(configuration: IProductConfiguration) {
        this.configuration = configuration;
    }

    // #endregion

    // #region Methods

    /**
     * Calculates the list price including value added tax.
     *
     * @returns Nothing for a selection that is incomplete or cannot be built.
     */
    public price(selection: IProductSelection): number | undefined {
        const { base, options, rules, vatRatePercent } = this.configuration;
        const basePrice = this.version(selection.base)?.price;
        if (basePrice === undefined || !isComplete(base, selection.base) || !isComplete(options, selection.options) || !this.exists(selection))
            return undefined;
        const matching = rules.filter((rule) => applies(rule, selection));
        if (matching.some((rule) => !isFulfilled(rule, selection))) return undefined;
        const replacements = new Set(matching.flatMap(({ surcharge }) => (surcharge === null ? [] : [surcharge])));
        if (replacements.size > 1) return undefined;
        const surcharges = options.flatMap(({ key, values }) =>
            values.filter((value) => value.key === selection.options[key]).map(({ surcharge }) => surcharge),
        );
        const [surcharge = surcharges.reduce((sum, value) => sum + value, 0)] = replacements;
        const net = round(basePrice + surcharge);
        return round(net + round((net * vatRatePercent) / 100));
    }

    /**
     * Completes a wish, for example from a shared address, to a selection that can be built.
     *
     * @param wish - Values by the names from `selectionValues`. Unknown ones are ignored. The first one counts most when something has to change.
     * @returns Nothing when no selection was found.
     */
    public complete(wish: Readonly<Record<string, string>> = {}): IProductSelection | undefined {
        const { base, options, basePrices, combinations } = this.configuration;
        const cheapest = [...basePrices].sort((left, right) => left.price - right.price)[0]?.matches ?? {};
        const choose = (kind: keyof IProductSelection, choices: readonly IProductChoice[], suggestion: Readonly<Record<string, string>>) =>
            Object.fromEntries(
                choices.flatMap(({ key, values }) => {
                    const known = [wish[nameOf(kind, key)], suggestion[key], values[0]?.key].find((value) => values.some((entry) => entry.key === value));
                    return known === undefined ? [] : [[key, known]];
                }),
            );
        const selection: IProductSelection = { base: choose('base', base, cheapest), options: choose('options', options, {}) };
        if (this.price(selection) !== undefined) return selection;
        if (combinations) {
            const [first] = Object.entries(wish);
            const distance = (candidate: IProductSelection) =>
                (first && selectionValues(candidate)[first[0]] !== first[1] ? 1000 : 0) +
                countDifferences(candidate.base, selection.base) +
                countDifferences(candidate.options, selection.options);
            return combinations.filter((candidate) => this.price(candidate) !== undefined).sort((left, right) => distance(left) - distance(right))[0];
        }
        return this.nearest(selection, Object.keys(wish)[0]) ?? this.repair(selection);
    }

    /** Names the selected values, for example `Farbe: Schwarz`. Choices with a single value are left out. */
    public describe(selection: IProductSelection): string[] {
        const { base, options } = this.configuration;
        const names = (choices: readonly IProductChoice[], selected: Readonly<Record<string, string>>) =>
            choices.flatMap(({ key, label, values }) =>
                values.filter((value) => values.length > 1 && value.key === selected[key]).map((value) => `${label}: ${value.label}`),
            );
        return [...names(base, selection.base), ...names(options, selection.options)];
    }

    /** The technical values of the selected version that differ from those of the product. */
    public technical({ base }: IProductSelection): Partial<ITechnicalValues> {
        return this.version(base)?.technical ?? {};
    }

    /** The image that fits the selection best, or nothing when no image belongs to it. */
    public image({ base, options }: IProductSelection): IImage | undefined {
        const selected: Readonly<Record<string, string>> = { ...base, ...options };
        return this.configuration.images
            .map(({ matches, image }) => ({ image, conditions: Object.entries(matches) }))
            .filter(({ conditions }) => conditions.length > 0 && conditions.every(([key, value]) => selected[key] === value))
            .sort((left, right) => right.conditions.length - left.conditions.length)[0]?.image;
    }

    /** Changes one or two choices, but not the kept one. */
    private nearest(selection: IProductSelection, kept: string | undefined): IProductSelection | undefined {
        const isPossible = (candidate: IProductSelection) => this.price(candidate) !== undefined;
        const neighbors = this.neighbors(selection, kept);
        const single = neighbors.find(isPossible);
        if (single) return single;
        for (const neighbor of neighbors) {
            const double = this.neighbors(neighbor, kept).find(isPossible);
            if (double) return double;
        }
        return undefined;
    }

    private neighbors(selection: IProductSelection, kept: string | undefined): IProductSelection[] {
        return (['options', 'base'] as const).flatMap((kind) =>
            this.configuration[kind]
                .filter(({ key }) => nameOf(kind, key) !== kept)
                .flatMap(({ key, values }) =>
                    values
                        .filter((value) => value.key !== selection[kind][key])
                        .map((value) => ({ ...selection, [kind]: { ...selection[kind], [key]: value.key } })),
                ),
        );
    }

    /** Changes one choice after the other until every rule is fulfilled. */
    private repair(start: IProductSelection): IProductSelection | undefined {
        let selection = start;
        for (let step = 0; step < maximumRepairs && this.price(selection) === undefined; step++) {
            const broken = this.configuration.rules.find((rule) => applies(rule, selection) && !isFulfilled(rule, selection));
            const requirement = broken && (broken.all.find((entry) => !accepts(entry, selection)) ?? broken.any[0]);
            const next = requirement && this.change(selection, requirement);
            if (!next) return undefined;
            selection = next;
        }
        return this.price(selection) === undefined ? undefined : selection;
    }

    private change(selection: IProductSelection, { choice, values }: IProductRequirement): IProductSelection | undefined {
        for (const kind of ['options', 'base'] as const) {
            const known = this.configuration[kind].find(({ key }) => key === choice)?.values.find(({ key }) => values.includes(key));
            if (known && choice !== null) return { ...selection, [kind]: { ...selection[kind], [choice]: known.key } };
        }
        return undefined;
    }

    private version(selected: IProductSelection['base']): IProductConfiguration['basePrices'][number] | undefined {
        const matching = this.configuration.basePrices
            .map((entry) => ({ entry, conditions: Object.entries(entry.matches) }))
            .filter(({ conditions }) => conditions.every(([key, value]) => selected[key] === value));
        const precision = Math.max(...matching.map(({ conditions }) => conditions.length));
        const [best, ...others] = matching.filter(({ conditions }) => conditions.length === precision);
        return others.length ? undefined : best?.entry;
    }

    private exists(selection: IProductSelection): boolean {
        const { combinations } = this.configuration;
        return (
            !combinations ||
            combinations.some((entry) => countDifferences(entry.base, selection.base) === 0 && countDifferences(entry.options, selection.options) === 0)
        );
    }

    // #endregion
}

/**
 * The name under which a form or an address carries a choice. Basic choices and options may have the same key.
 *
 * @internal
 */
export function nameOf(kind: keyof IProductSelection, key: string): string {
    return `${kind === 'base' ? 'b' : 'o'}-${key}`;
}

/**
 * Turns a selection into named values for a form or an address.
 *
 * @public
 */
export function selectionValues(selection: IProductSelection): Record<string, string> {
    return Object.fromEntries(
        (['base', 'options'] as const).flatMap((kind) => Object.entries(selection[kind]).map(([key, value]) => [nameOf(kind, key), value] as const)),
    );
}

function isComplete(choices: readonly IProductChoice[], selected: Readonly<Record<string, string>>): boolean {
    return Object.keys(selected).length === choices.length && choices.every(({ key, values }) => values.some((value) => value.key === selected[key]));
}

function applies(rule: Rule, selection: IProductSelection): boolean {
    return (['base', 'options'] as const).every((kind) => Object.entries(rule[kind]).every(([key, values]) => values.includes(selection[kind][key] ?? '')));
}

function isFulfilled({ all, any }: Rule, selection: IProductSelection): boolean {
    return all.every((entry) => accepts(entry, selection)) && (!any.length || any.some((entry) => accepts(entry, selection)));
}

function accepts({ choice, values }: IProductRequirement, { base, options }: IProductSelection): boolean {
    return !values.length || (choice !== null && values.includes({ ...base, ...options }[choice] ?? ''));
}

function countDifferences(left: Readonly<Record<string, string>>, right: Readonly<Record<string, string>>): number {
    return [...new Set([...Object.keys(left), ...Object.keys(right)])].filter((key) => left[key] !== right[key]).length;
}

/** Rounds to cents and removes the inaccuracy of binary numbers first. */
function round(amount: number): number {
    return Math.round(Number((amount * 100).toFixed(6))) / 100;
}
