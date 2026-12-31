// #region Imports

import type {
    IBlock,
    ICategory,
    ICompany,
    IImage,
    IPage,
    IPost,
    IProduct,
    IProject,
    ISite,
    IWebsite,
    IWebsiteContent,
    IWebsiteSettings,
    WebsiteRoutes,
    WebsiteVisit,
} from '@flamox365/website-model';
import {
    blockDefinition,
    pageDefinitions,
    ReferenceField,
    WebsiteIntl,
    type IWebsiteReferences,
    type RecordKind,
    type ReferenceSource,
} from '@flamox365/website-model';
import { starterPictures } from '../assets/starterImageUrls.js';
import { WebsiteTexts } from './WebsiteTexts.js';

// #endregion

/**
 * Connects the website with the designer that shows it in a frame.
 *
 * @public
 */
export interface IWebsiteEditing {
    /** The origin of the designer. Messages from any other origin are ignored. */
    readonly parentOrigin: string;
    /** Shows a block that visitors currently cannot see, for example a notice before its start. */
    readonly selectedBlockId?: string;
}

/**
 * What a page needs to render.
 *
 * @public
 */
export interface IWebsiteContextOptions {
    readonly website: IWebsite;
    readonly content: IWebsiteContent;
    readonly routes: WebsiteRoutes;
    readonly visit: WebsiteVisit;
    readonly editing?: IWebsiteEditing;
    /** The current day as `YYYY-MM-DD`. The default is today in Germany. */
    readonly today?: string;
    /** The labels of the blocks with the translations of the application. Without them the website speaks English. */
    readonly intl?: WebsiteIntl;
}

type WebsiteRecord = IProduct | ISite | IProject | IPost;

/**
 * Everything the blocks of one page can use.
 *
 * @public
 */
export class WebsiteContext {
    // #region Fields

    public readonly website: IWebsite;
    public readonly content: IWebsiteContent;
    public readonly routes: WebsiteRoutes;
    public readonly visit: WebsiteVisit;
    public readonly editing: IWebsiteEditing | undefined;
    public readonly today: string;
    public readonly intl: WebsiteIntl;
    public readonly texts: WebsiteTexts;
    public readonly company: ICompany;
    public readonly categories: readonly ICategory[];
    public readonly sites: readonly ISite[];
    private readonly _pictures: Readonly<Partial<Record<string, IImage>>>;
    private readonly _record: WebsiteRecord | undefined;

    // #endregion

    // #region Ctor

    private constructor(options: IWebsiteContextOptions, company: ICompany, categories: readonly ICategory[], sites: readonly ISite[], record?: WebsiteRecord) {
        this.website = options.website;
        this.content = options.content;
        this.routes = options.routes;
        this.visit = options.visit;
        this.editing = options.editing;
        this.today = options.today ?? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format();
        this.intl = options.intl ?? new WebsiteIntl();
        this.texts = new WebsiteTexts(this.intl);
        this._pictures = starterPictures(this.intl.pictures);
        this.company = company;
        this.categories = categories;
        this.sites = sites;
        this._record = record;
    }

    // #endregion

    // #region Properties

    public get page(): IPage {
        return this.visit.page;
    }

    public get settings(): IWebsiteSettings {
        return this.website.settings;
    }

    /** The icon of the wish list, which depends on the design. */
    public get wishIcon(): 'bookmark' | 'heart' {
        return this.settings.design === 'classic' ? 'heart' : 'bookmark';
    }

    /** The name of the shown record or page. */
    public get heading(): string {
        return this._record?.name ?? this.page.name;
    }

    /** The title for browsers and search engines. */
    public get title(): string {
        return this._record ? `${this._record.name} | ${this.company.name}` : this.page.title;
    }

    /** The description for search engines. */
    public get description(): string {
        const own = this._record && 'description' in this._record ? this._record.description : undefined;
        const text = (own || this.page.description).replace(/\s+/gu, ' ').trim();
        // A search result that ends inside of a word looks broken.
        return text.length > maximumDescription ? `${text.slice(0, maximumDescription).replace(/\s+\S*$/u, '')} …` : text;
    }

    /** The product of a product page. */
    public get product(): IProduct {
        return this.record('product');
    }

    /** The site of a site page. */
    public get site(): ISite {
        return this.record('site');
    }

    /** The project of a project page. */
    public get project(): IProject {
        return this.record('project');
    }

    /** The article of a guide page. */
    public get post(): IPost {
        return this.record('post');
    }

    // #endregion

    // #region Methods

    /**
     * Loads what every page shows and the record of the address.
     *
     * @returns Nothing when the record does not exist or the page is blank. Answer the request with status 404 then. The designer still sees a blank page.
     */
    public static async load(options: IWebsiteContextOptions): Promise<WebsiteContext | undefined> {
        const { content, editing, routes, visit } = options;
        if (!editing && routes.isBlank(visit.page.id)) return undefined;
        const kind = WebsiteContext.recordKind(visit.page);
        const [company, categories, sites, record] = await Promise.all([
            content.company(),
            content.categories(),
            content.sites(),
            kind && WebsiteContext.loadRecord(content, kind, visit.recordId),
        ]);
        return kind && !record ? undefined : new WebsiteContext(options, company, categories, sites, record);
    }

    /** The address of a destination, or nothing when it is not available. */
    public href(target: string): string | undefined {
        return this.routes.href(target, this.company);
    }

    /** Tells whether visitors can open a page. */
    public isEnabled(pageId: string): boolean {
        return this.website.pages.some((page) => page.id === pageId && page.enabled) && !this.routes.isBlank(pageId);
    }

    /** Tells whether the heading of a block is the main heading of the page. */
    public isMain(block: IBlock): boolean {
        return this.page.blocks.find((candidate) => candidate.enabled)?.id === block.id;
    }

    /** The records a block can show, so that a section without any can be told from one that shows them all. */
    public async references(block: IBlock): Promise<IWebsiteReferences> {
        const sources: Partial<Record<ReferenceSource, () => Promise<readonly { readonly id: string; readonly name: string }[]>>> = {
            categories: async () => this.categories,
            sites: async () => this.sites,
            manufacturers: () => this.content.manufacturers(),
            services: () => this.content.services(),
            projects: () => this.content.projects(),
            people: () => this.content.people(),
            posts: () => this.content.posts(),
        };
        const fields = Object.values(blockDefinition(block.type).fields).filter((field) => field instanceof ReferenceField);
        const entries = fields.map(async ({ source }) => [source, (await sources[source]?.())?.map(({ id, name }) => ({ value: id, label: name }))]);
        return Object.fromEntries(await Promise.all(entries)) as IWebsiteReferences;
    }

    /** Finds a starter image or an image of the organization. */
    public async image(id: string): Promise<IImage | undefined> {
        const image = this._pictures[id] ?? (await this.content.image(id));
        return image?.src ? image : undefined;
    }

    /** The image others see when they share the page: that of the record, the chosen one, the first of the page or that of the home page. */
    public async shareImage(): Promise<IImage | undefined> {
        if (this._record?.image && isPhoto(this._record.image)) return this._record.image;
        const home = this.website.pages.find(({ kind }) => kind === 'home');
        const candidates = [this.page, home].flatMap((page) => [
            page?.image,
            ...(page?.blocks.filter((block) => block.enabled) ?? []).flatMap((block) => Object.values(block.properties)),
        ]);
        for (const id of candidates) {
            const image = typeof id === 'string' && id ? await this.image(id) : undefined;
            if (image && isPhoto(image)) return image;
        }
        return undefined;
    }

    private static recordKind(page: IPage): RecordKind | undefined {
        return pageDefinitions.find((definition) => definition.id === page.id)?.record;
    }

    private static async loadRecord(content: IWebsiteContent, kind: RecordKind, id: string): Promise<WebsiteRecord | undefined> {
        const byId = (records: readonly WebsiteRecord[]) => records.find((record) => record.id === id);
        switch (kind) {
            case 'product':
                return byId(await content.products([id]));
            case 'site':
                return byId(await content.sites());
            case 'project':
                return byId(await content.projects());
            case 'post':
                return byId(await content.posts());
            case 'category':
                return undefined;
        }
    }

    private record<TRecord extends WebsiteRecord>(kind: RecordKind): TRecord {
        if (!this._record || WebsiteContext.recordKind(this.page) !== kind) throw new Error(`The page ${this.page.id} does not show a ${kind}.`);
        return this._record as TRecord;
    }

    // #endregion
}

/** Search engines show about this many letters of a description. */
const maximumDescription = 160;

/** Other services cannot show drawings. */
function isPhoto({ src }: IImage): boolean {
    return /^(?:https:|\/)/u.test(src) && !/\.svg(?:$|\?)/u.test(src);
}
