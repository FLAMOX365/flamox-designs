// #region Imports

import { formatLabel, type IBlock, type IPage, type IPost, type IProduct, type IProject, type ISite } from '@flamox365/website-model';
import type { WebsiteContext } from './WebsiteContext.js';

// #endregion

export type WebsiteRecord = IProduct | ISite | IProject | IPost;

/** Search engines show about this many letters. */
const maximumTitle = 70;
const maximumDescription = 160;
/** A shorter description leaves room for the name and the places of the organization. */
const shortDescription = 100;
/** More places make a title hard to read. */
const maximumPlaces = 2;

/** Writes the title and the description of a page for search engines. Own words of the organization come first. */
export class SearchTexts {
    // #region Fields

    private readonly _context: WebsiteContext;
    private readonly _record: WebsiteRecord | undefined;

    // #endregion

    // #region Ctor

    constructor(context: WebsiteContext, record: WebsiteRecord | undefined) {
        this._context = context;
        this._record = record;
    }

    // #endregion

    // #region Properties

    public get title(): string {
        return (!this._record && this._context.page.title.trim()) || this.suggestedTitle;
    }

    /** What the title is without own words. */
    public get suggestedTitle(): string {
        const { company, intl, page } = this._context;
        const withCompany = (name: string) => [name, company.name].filter(Boolean).join(' | ');
        if (this._record) return withCompany(this.recordName(this._record));
        const name = page.kind === 'home' ? intl.search.home : page.name;
        const places = this.places;
        if (page.kind === 'legal' || page.id === 'guide' || !places) return withCompany(name);
        const local = withCompany(formatLabel(intl.search.inPlace, name, places));
        return local.length > maximumTitle ? withCompany(name) : local;
    }

    public get description(): string {
        const own = this._record ? '' : oneLine(this._context.page.description);
        return own ? shorten(own) : this.suggestedDescription;
    }

    /** What the description is without own words. */
    public get suggestedDescription(): string {
        const { company, page } = this._context;
        const record = this._record && 'description' in this._record ? this._record.description : undefined;
        const described = oneLine(record ?? '');
        if (described) return shorten(described);
        const text = this._record ? this.recordName(this._record) : this.lead(page) || this.general(page) || page.name;
        const origin = [company.name, this.places].filter(Boolean).join(', ');
        const sentence = /[.!?…]$/u.test(text) ? text : `${text}.`;
        return shorten(sentence.length < shortDescription && origin ? `${sentence} ${origin}` : sentence);
    }

    /** The first places of the organization, ready to read. */
    private get places(): string {
        const names = [...new Set(this._context.sites.map((site) => (site.place ?? site.name).trim()))].filter(Boolean);
        return new Intl.ListFormat(this._context.intl.locale, { type: 'conjunction' }).format(names.slice(0, maximumPlaces));
    }

    // #endregion

    // #region Methods

    /** Visitors search for a product with its manufacturer and for a site with its place. */
    private recordName(record: WebsiteRecord): string {
        const contains = (part: string) => record.name.toLocaleLowerCase().includes(part.toLocaleLowerCase());
        if ('manufacturer' in record && !contains(record.manufacturer)) return `${record.manufacturer} ${record.name}`.trim();
        if ('street' in record && record.place && !contains(record.place)) return formatLabel(this._context.intl.search.inPlace, record.name, record.place);
        return record.name;
    }

    /** The first introduction on the page says best what it is about. */
    private lead(page: IPage): string {
        const leads = page.blocks.filter((block) => block.enabled).map(({ properties }: IBlock) => ('lead' in properties ? properties.lead : undefined));
        return oneLine(leads.find((lead): lead is string => typeof lead === 'string' && lead.trim() !== '') ?? '');
    }

    private general({ id, kind }: IPage): string {
        const { search } = this._context.intl;
        if (kind === 'home') return search.homeDescription;
        const texts: Readonly<Partial<Record<string, string>>> = {
            products: search.productsDescription,
            finder: search.finderDescription,
            exhibition: search.exhibitionDescription,
            sites: search.sitesDescription,
            team: search.teamDescription,
            projects: search.projectsDescription,
            guide: search.guideDescription,
            service: search.serviceDescription,
            contact: search.contactDescription,
        };
        return texts[id] ?? '';
    }

    // #endregion
}

function oneLine(text: string): string {
    return text.replace(/\s+/gu, ' ').trim();
}

/** A search result that ends inside of a word looks broken. */
function shorten(text: string): string {
    return text.length > maximumDescription ? `${text.slice(0, maximumDescription - 1).replace(/\s+\S*$/u, '')} …` : text;
}
