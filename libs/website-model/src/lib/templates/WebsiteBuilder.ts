// #region Imports

import { blockDefinition, type BlockProperties, type BlockType } from '../blocks/blockDefinitions.js';
import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import type { IBlock, IPage } from '../website/IWebsite.js';
import { pageDefinitions, type IPageDefinition } from '../website/pageDefinitions.js';
import type { StarterTexts } from './StarterTexts.js';

// #endregion

/**
 * The start of a new free page.
 *
 * @public
 */
export interface IFreePageOptions {
    readonly id: string;
    readonly name: string;
    /** The address below the website. */
    readonly slug: string;
    readonly description: string;
    readonly inMenu?: boolean;
    readonly blocks: readonly IBlock[];
}

/**
 * Creates blocks and pages with their initial values.
 *
 * @public
 */
export class WebsiteBuilder {
    // #region Fields

    private readonly _companyName: string;
    private readonly _references: IWebsiteReferences;
    private readonly _createId: () => string;
    private readonly _texts: StarterTexts;

    // #endregion

    // #region Ctor

    constructor(
        companyName: string,
        references: IWebsiteReferences = {},
        createId: () => string = () => globalThis.crypto.randomUUID(),
        texts: StarterTexts = {},
    ) {
        this._companyName = companyName;
        this._references = references;
        this._createId = createId;
        this._texts = texts;
    }

    // #endregion

    // #region Methods

    /** Creates a block. Properties that are not given keep their initial value. */
    public block<TType extends BlockType>(type: TType, properties: Partial<BlockProperties<TType>> = {}, enabled = true): IBlock<TType> {
        const definition = blockDefinition(type);
        const initial = { ...definition.createProperties(this._references), ...properties };
        return { id: this._createId(), type, enabled, properties: definition.translate(initial, this._texts) as BlockProperties<TType> };
    }

    /** Creates an additional page that accepts any free block. */
    public freePage(options: IFreePageOptions): IPage {
        return this.page({ ...options, kind: 'free', icon: 'document', inMenu: options.inMenu ?? false }, options.blocks);
    }

    /** Creates every standard page. Pages with a fixed structure receive their sections. */
    public standardPages(home: readonly IBlock[], service: readonly IBlock[], disabled: readonly string[] = []): IPage[] {
        return pageDefinitions.map((definition) => {
            const blocks = definition.id === 'home' ? home : definition.id === 'service' ? service : this.sections(definition);
            return { ...this.page(definition, blocks), enabled: !disabled.includes(definition.id) };
        });
    }

    /** The identifiers of the first records of a source. */
    public first(source: keyof IWebsiteReferences, count: number): string[] {
        return (this._references[source] ?? []).slice(0, count).map((reference) => reference.value);
    }

    private sections(definition: IPageDefinition): IBlock[] {
        const adjustments: Readonly<Record<string, Readonly<Partial<Record<BlockType, object>>>>> = {
            sites: { sites: { title: 'All locations', lead: '' } },
            site: { enquiry: { title: 'Ask this location' } },
            projects: { projects: { title: 'Customer projects', actionLabel: '' } },
            contact: { sites: { title: 'Our locations', lead: '', hours: false } },
        };
        return (definition.blocks ?? []).map((type) => this.block(type, adjustments[definition.id]?.[type]));
    }

    private page(definition: Omit<IPageDefinition, 'blocks'>, blocks: readonly IBlock[]): IPage {
        const name = this._texts[definition.name] ?? definition.name;
        return {
            id: definition.id,
            kind: definition.kind,
            name,
            slug: this._texts[`/${definition.slug}`]?.slice(1) ?? definition.slug,
            enabled: true,
            inMenu: definition.inMenu,
            title: `${name} | ${this._companyName}`.slice(0, 70),
            description: this._texts[definition.description] ?? definition.description,
            blocks,
        };
    }

    // #endregion
}
