// #region Imports

import { blockDefinition, type BlockProperties, type BlockType } from '../blocks/blockDefinitions.js';
import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import type { IBlock, IPage } from '../website/IWebsite.js';
import { pageDefinitions, type IPageDefinition } from '../website/pageDefinitions.js';

// #endregion

/**
 * The start of a new free page.
 *
 * @public
 */
export interface IFreePageOptions {
    readonly id: string;
    readonly name: string;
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

    // #endregion

    // #region Ctor

    constructor(companyName: string, references: IWebsiteReferences = {}, createId: () => string = () => globalThis.crypto.randomUUID()) {
        this._companyName = companyName;
        this._references = references;
        this._createId = createId;
    }

    // #endregion

    // #region Methods

    /** Creates a block. Properties that are not given keep their initial value. */
    public block<TType extends BlockType>(type: TType, properties: Partial<BlockProperties<TType>> = {}, enabled = true): IBlock<TType> {
        const initial = blockDefinition(type).createProperties(this._references);
        return { id: this._createId(), type, enabled, properties: { ...initial, ...properties } as BlockProperties<TType> };
    }

    /** Creates an additional page that accepts any free block. */
    public freePage(options: IFreePageOptions): IPage {
        return this.page({ ...options, kind: 'free', icon: 'document', slug: options.id, inMenu: options.inMenu ?? false }, options.blocks);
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
            sites: { sites: { title: 'Alle Standorte', lead: '' } },
            site: { enquiry: { title: 'Frag diesen Standort' } },
            projects: { projects: { title: 'Kundenprojekte', actionLabel: '' } },
            contact: { sites: { title: 'Unsere Standorte', lead: '', hours: false } },
        };
        return (definition.blocks ?? []).map((type) => this.block(type, adjustments[definition.id]?.[type]));
    }

    private page(definition: Omit<IPageDefinition, 'blocks'>, blocks: readonly IBlock[]): IPage {
        return {
            id: definition.id,
            kind: definition.kind,
            name: definition.name,
            slug: definition.slug,
            enabled: true,
            inMenu: definition.inMenu,
            title: `${definition.name} | ${this._companyName}`.slice(0, 70),
            description: definition.description,
            blocks,
        };
    }

    // #endregion
}
