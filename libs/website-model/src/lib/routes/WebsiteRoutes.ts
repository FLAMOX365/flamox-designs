// #region Imports

import type { ICategory, ICompany, ISite } from '../content/records.js';
import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import type { IPage, IWebsite } from '../website/IWebsite.js';
import { isBlankPage } from '../website/isBlankPage.js';
import { pageDefinitions } from '../website/pageDefinitions.js';
import { visitParameters, WebsiteVisit } from './WebsiteVisit.js';
import { WebsiteTarget, type ContactKind, type RecordKind } from './WebsiteTarget.js';

// #endregion

/**
 * What the host knows about the addresses of a website.
 *
 * @public
 */
export interface IWebsiteRoutesOptions {
    /** The path below which the website is served, for example `/` or `/ofenhaus`. */
    readonly basePath?: string;
    /** The address of the booking page. Without it no booking button appears. */
    readonly bookingUrl?: string;
    /** The address that receives enquiries. Without it no form appears. */
    readonly enquiryUrl?: string;
    /** The address that names the postcode of a position. Without it visitors type their postcode. */
    readonly postcodeUrl?: string;
    /** Adds parameters to every address, for example the token of a preview. */
    readonly parameters?: Readonly<Record<string, string>>;
    /** The records of the organization. With them, a page without anything to show has no address. */
    readonly references?: IWebsiteReferences;
}

/**
 * Translates between destinations and addresses.
 *
 * @public
 */
export class WebsiteRoutes {
    // #region Fields

    public readonly enquiryUrl: string | undefined;
    public readonly postcodeUrl: string | undefined;
    /** Parameters that every address and every form carries along. */
    public readonly parameters: Readonly<Record<string, string>>;
    private readonly _website: IWebsite;
    private readonly _basePath: string;
    private readonly _bookingUrl: string | undefined;
    private readonly _blankPages: ReadonlySet<string>;

    // #endregion

    // #region Ctor

    constructor(website: IWebsite, options: IWebsiteRoutesOptions = {}) {
        this._website = website;
        this._basePath = `/${options.basePath ?? ''}`.replace(/\/{2,}/gu, '/').replace(/\/$/u, '');
        this._bookingUrl = options.bookingUrl;
        this.enquiryUrl = options.enquiryUrl;
        this.postcodeUrl = options.postcodeUrl;
        this.parameters = options.parameters ?? {};
        const { references } = options;
        this._blankPages = new Set(references && website.pages.filter((page) => isBlankPage(page, website, references)).map((page) => page.id));
    }

    // #endregion

    // #region Methods

    /**
     * Finds the address of a destination.
     *
     * @param target - The stored destination.
     * @param company - Provides phone number and email address.
     * @returns Nothing when the destination does not exist or its page is turned off or blank, so no button ever leads nowhere.
     */
    public href(target: string, company?: Pick<ICompany, 'phone' | 'email'>): string | undefined {
        const parsed = WebsiteTarget.parse(target);
        if (!parsed) return undefined;
        switch (parsed.kind) {
            case 'booking':
                return this._bookingUrl;
            case 'phone':
                return company?.phone ? `tel:${company.phone.replace(/[^\d+]/gu, '')}` : undefined;
            case 'email':
                return company?.email ? `mailto:${encodeURIComponent(company.email).replace('%40', '@')}` : undefined;
            case 'link':
                return parsed.id;
            case 'page':
                return this.page(parsed.id);
            case 'category':
                return this.page('products', '', { [visitParameters.category]: parsed.id });
            default:
                return this.record(parsed.kind, parsed.id);
        }
    }

    /** The address of a page with additional parameters. */
    public page(id: string, recordId = '', parameters: Readonly<Record<string, string | readonly string[]>> = {}): string | undefined {
        const page = this._website.pages.find((candidate) => candidate.id === id && candidate.enabled);
        if (!page || this.isBlank(id)) return undefined;
        const segments = [page.slug, encodeURIComponent(recordId)].filter(Boolean);
        const path = [this._basePath, ...segments].join('/') || '/';
        const query = new URLSearchParams(this.parameters);
        for (const [name, values] of Object.entries(parameters)) for (const value of [values].flat()) query.append(name, value);
        return query.size ? `${path}?${query}` : path;
    }

    /** Tells whether a page currently has nothing to show. Without the records of the organization no page counts as blank. */
    public isBlank(pageId: string): boolean {
        return this._blankPages.has(pageId);
    }

    /**
     * Finds the page for an address.
     *
     * @returns Nothing for an unknown or disabled page. Whether a record exists is decided by the content. A blank page is found as well, so the designer can show it.
     */
    public resolve(url: URL): WebsiteVisit | undefined {
        const base = this._basePath;
        if (base && url.pathname !== base && !url.pathname.startsWith(`${base}/`)) return undefined;
        let segments: string[];
        try {
            segments = url.pathname.slice(base.length).split('/').filter(Boolean).map(decodeURIComponent);
        } catch {
            return undefined;
        }
        const [slug = '', recordId = '', ...rest] = segments;
        if (rest.length) return undefined;
        const page = this._website.pages.find(
            (candidate) => candidate.enabled && candidate.slug === slug && Boolean(this.recordKind(candidate)) === Boolean(recordId),
        );
        return page ? new WebsiteVisit(page, recordId, url.searchParams) : undefined;
    }

    /**
     * Lists every destination a user can choose, with the names from the menu.
     *
     * @param categories - The categories of the organization.
     * @param sites - The sites of the organization.
     * @param contacts - The names of the ways to reach the organization.
     */
    public targets(
        categories: readonly ICategory[],
        sites: readonly ISite[],
        contacts: Readonly<Record<ContactKind, string>> = { booking: 'Make an appointment', phone: 'Call', email: 'Write an email' },
    ): { readonly value: string; readonly label: string }[] {
        return [
            ...this._website.pages.filter((page) => !this.recordKind(page)).map((page) => ({ value: page.id, label: page.name })),
            ...categories.map((category) => ({ value: WebsiteTarget.record('category', category.id), label: category.name })),
            ...sites.map((site) => ({ value: WebsiteTarget.record('site', site.id), label: site.name })),
            ...Object.entries(contacts).map(([value, label]) => ({ value, label })),
        ];
    }

    private record(kind: RecordKind, id: string): string | undefined {
        const definition = pageDefinitions.find((candidate) => candidate.record === kind);
        return definition && this.page(definition.id, id);
    }

    private recordKind(page: IPage): RecordKind | undefined {
        return pageDefinitions.find((definition) => definition.id === page.id)?.record;
    }

    // #endregion
}
