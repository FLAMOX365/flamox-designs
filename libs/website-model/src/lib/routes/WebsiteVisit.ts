// #region Imports

import type { IProductSearch, ProductFilter, ProductSort } from '../content/IProductSearch.js';
import { finderQuestions } from '../content/finderQuestions.js';
import type { IPage } from '../website/IWebsite.js';

// #endregion

const filterParameters: Readonly<Record<ProductFilter, string>> = {
    category: 'bauart',
    manufacturer: 'marke',
    series: 'baureihe',
    power: 'leistung',
    width: 'breite',
    height: 'hoehe',
    depth: 'tiefe',
    price: 'preis',
    flue: 'rauchrohr',
    glass: 'scheibe',
    energy: 'energie',
    feature: 'ausstattung',
    site: 'standort',
};

/**
 * The names of the address parameters that blocks read and write.
 *
 * @public
 */
export const visitParameters = Object.freeze({
    ...filterParameters,
    search: 'suche',
    sort: 'sortierung',
    listPage: 'seite',
    topic: 'thema',
    postcode: 'plz',
    answer: 'antwort',
    wishlist: 'merken',
    comparison: 'vergleich',
    form: 'anfrage',
    sent: 'gesendet',
    subject: 'ofen',
});

/**
 * The most products a visitor can compare.
 *
 * @public
 */
export const maximumComparedProducts = 3;
const sorts: readonly ProductSort[] = ['new', 'name', 'power', 'price'];
const maximumWishes = 60;
const maximumChoices = 60;

/**
 * What a visitor asked for. Everything comes from the address, so pages work without scripts and can be shared.
 *
 * @public
 */
export class WebsiteVisit {
    // #region Fields

    public readonly page: IPage;
    /** The identifier of the shown record, empty for pages without one. */
    public readonly recordId: string;
    private readonly _parameters: URLSearchParams;

    // #endregion

    // #region Ctor

    constructor(page: IPage, recordId = '', parameters = new URLSearchParams()) {
        this.page = page;
        this.recordId = recordId;
        this._parameters = parameters;
    }

    // #endregion

    // #region Properties

    public get searchText(): string {
        return this.text(visitParameters.search, 100);
    }

    /** The page of the product list, starting with 1. */
    public get listPage(): number {
        const value = this.text(visitParameters.listPage, 6);
        return /^[1-9]\d*$/u.test(value) ? Number(value) : 1;
    }

    public get topic(): string {
        return this.text(visitParameters.topic, 100);
    }

    public get postcode(): string {
        return this.text(visitParameters.postcode, 10);
    }

    public get form(): string {
        return this.text(visitParameters.form, 20);
    }

    /** The product a visitor asks about. */
    public get subject(): string {
        return this.text(visitParameters.subject, 120);
    }

    /** The values a visitor chose for a product, named as `selectionValues` does. */
    public get selection(): Readonly<Record<string, string>> {
        return Object.fromEntries(
            [...this._parameters]
                .filter(([name, value]) => /^[bo]-/u.test(name) && value)
                .slice(0, maximumChoices)
                .map(([name, value]) => [name, value.slice(0, 120)]),
        );
    }

    /** The host sent the enquiry and led the visitor back. */
    public get isSent(): boolean {
        return this._parameters.get(visitParameters.sent) === '1';
    }

    public get wishes(): readonly string[] {
        return this.list(visitParameters.wishlist, maximumWishes);
    }

    public get compared(): readonly string[] {
        return this.list(visitParameters.comparison, maximumComparedProducts);
    }

    /** The answers of the product finder up to the first invalid one. */
    public get answers(): readonly number[] {
        const answers: number[] = [];
        for (const [index, value] of this._parameters.getAll(visitParameters.answer).entries()) {
            const answer = /^\d$/u.test(value) ? Number(value) : -1;
            if (!finderQuestions[index]?.answers[answer]) break;
            answers.push(answer);
        }
        return answers;
    }

    // #endregion

    // #region Methods

    /**
     * The search of the product list.
     *
     * @param defaultSort - The order until the visitor chooses another one.
     */
    public productSearch(defaultSort: string): IProductSearch {
        const chosen = [this._parameters.get(visitParameters.sort), defaultSort].find((value) => sorts.includes(value as ProductSort));
        return {
            text: this.searchText,
            sort: (chosen as ProductSort | undefined) ?? 'new',
            filters: Object.fromEntries(Object.entries(filterParameters).map(([filter, parameter]) => [filter, this.values(parameter)])),
            choices: Object.fromEntries(Object.keys(this.selection).map((name) => [name, this.values(name)])),
        };
    }

    private values(name: string): string[] {
        return this._parameters
            .getAll(name)
            .filter(Boolean)
            .slice(0, 40)
            .map((value) => value.slice(0, 120));
    }

    private text(name: string, maximum: number): string {
        return (this._parameters.get(name) ?? '').trim().slice(0, maximum);
    }

    private list(name: string, maximum: number): string[] {
        return [...new Set(this.text(name, 8000).split(',').filter(Boolean))].slice(0, maximum);
    }

    // #endregion
}
