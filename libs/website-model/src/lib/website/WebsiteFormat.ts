// #region Imports

import { z } from 'zod';
import { blockDefinition, blockDefinitions, type BlockType } from '../blocks/blockDefinitions.js';
import type { IFieldContext } from '../fields/IFieldContext.js';
import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import type { MissingContent } from '../fields/MissingContent.js';
import type { StarterTexts } from '../templates/StarterTexts.js';
import { websiteSettingsSchema } from '../theme/IWebsiteSettings.js';
import type { IBlock, IPage, IWebsite, IWebsiteSearch } from './IWebsite.js';
import { pageDefinitions } from './pageDefinitions.js';

// #endregion

const maximumPages = 80;
const maximumBlocks = 40;
const maximumTexts = 400;
const identifier = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,79}$/u);
const verification = z
    .string()
    .regex(/^[\w-]*$/u)
    .max(120)
    .optional();
const search: z.ZodType<IWebsiteSearch> = z.object({
    enabled: z.boolean().optional(),
    googleVerification: verification,
    bingVerification: verification,
});
const slug = z
    .string()
    .regex(/^(?:[a-z0-9]+(?:-[a-z0-9]+)*)?$/u)
    .max(80);

/**
 * Reads and checks stored websites. API, designer and website use the same rules.
 *
 * @public
 */
export class WebsiteFormat {
    // #region Fields

    private readonly _schema: z.ZodType<IWebsite>;
    private readonly _texts: StarterTexts;

    // #endregion

    // #region Ctor

    /**
     * @param texts - The starter texts in the language of the website. Sections that did not exist yet when a website was saved start with them.
     */
    constructor(texts: StarterTexts = {}) {
        this._texts = texts;
        this._schema = this.createSchema();
    }

    // #endregion

    // #region Properties

    /** The complete schema, for example for a request body. */
    public get schema(): z.ZodType<IWebsite> {
        return this._schema;
    }

    // #endregion

    // #region Methods

    /**
     * Reads a stored website and fills settings and sections that did not exist yet when it was saved. Such a section starts turned off.
     * Titles and descriptions that an older template wrote become empty, because the website now writes better ones itself.
     *
     * @throws A ZodError that names every invalid value.
     */
    public parse(value: unknown): IWebsite {
        return this.withoutStarterSearch(this._schema.parse(this.withNewSections(this.upgraded(value))));
    }

    /**
     * Lists what keeps enabled sections from appearing.
     *
     * @param website - The website to check.
     * @param references - The records the organization offers. Without them, sections that show every record count as filled.
     * @returns One entry per empty section, for example to warn before publishing.
     */
    public emptyBlocks(
        website: IWebsite,
        references?: IWebsiteReferences,
    ): { readonly page?: string; readonly block: string; readonly reason: MissingContent }[] {
        const inspect = (block: IBlock, page?: string) => {
            const reason = block.enabled ? this.emptyReason(block, website, references) : undefined;
            return reason ? [{ page, block: block.id, reason }] : [];
        };
        return [
            ...Object.values(website.globals).flatMap((block) => inspect(block as IBlock)),
            ...website.pages.filter((page) => page.enabled).flatMap((page) => page.blocks.flatMap((block) => inspect(block, page.id))),
        ];
    }

    /** Explains why a block has nothing to show. */
    public emptyReason(block: IBlock, website: IFieldContext, references?: IWebsiteReferences): MissingContent | undefined {
        return blockDefinition(block.type).emptyReason(block.properties, website, references);
    }

    /** Turns the properties that older versions stored differently into those of this version. */
    private upgraded(value: unknown): unknown {
        const { globals, pages } = (value ?? {}) as Partial<IWebsite>;
        if (!globals || !Array.isArray(pages)) return value;
        const upgrade = (block: IBlock): IBlock =>
            block?.properties && Object.hasOwn(blockDefinitions, block.type)
                ? ({ ...block, properties: blockDefinition(block.type).upgrade(block.properties) } as IBlock)
                : block;
        return {
            ...(value as IWebsite),
            globals: Object.fromEntries(Object.entries(globals).map(([name, block]) => [name, upgrade(block as IBlock)])),
            pages: (pages as readonly IPage[]).map((page) => (Array.isArray(page?.blocks) ? { ...page, blocks: page.blocks.map(upgrade) } : page)),
        };
    }

    private withNewSections(value: unknown): unknown {
        const pages = (value as Partial<IWebsite> | null)?.pages;
        if (!Array.isArray(pages)) return value;
        const complete = (page: IPage): IPage => {
            const structure = pageDefinitions.find((definition) => definition.id === page.id)?.blocks;
            if (!structure || !Array.isArray(page.blocks)) return page;
            const missing = structure.filter((type) => !page.blocks.some((block) => block.type === type));
            const added = missing.map((type) => ({
                id: `${page.id}-${type}`,
                type,
                enabled: false,
                properties: blockDefinition(type).createProperties({}, this._texts),
            }));
            return added.length ? { ...page, blocks: [...page.blocks, ...added] } : page;
        };
        return { ...(value as IWebsite), pages: (pages as readonly IPage[]).map(complete) };
    }

    /** An older template gave every page the title `Name | Company` and the same description for everybody. */
    private withoutStarterSearch(website: IWebsite): IWebsite {
        const company = (page: IPage) => (page.title.startsWith(`${page.name} | `) ? page.title.slice(page.name.length + 3) : undefined);
        const companies = website.pages.map(company);
        const isStarter = (name: string | undefined) => name !== undefined && companies.filter((other) => other === name).length > 2;
        const pages = website.pages.map((page) => {
            const initial = pageDefinitions.find(({ id }) => id === page.id)?.description;
            const title = isStarter(company(page)) ? '' : page.title;
            const description = initial && [initial, this._texts[initial]].includes(page.description) ? '' : page.description;
            return title === page.title && description === page.description ? page : { ...page, title, description };
        });
        return { ...website, pages };
    }

    private createSchema(): z.ZodType<IWebsite> {
        const blockSchemas = Object.fromEntries(
            (Object.keys(blockDefinitions) as BlockType[]).map((type) => [
                type,
                z.object({ id: identifier, type: z.literal(type), enabled: z.boolean(), properties: blockDefinition(type).createSchema(this._texts) }),
            ]),
        ) as unknown as Record<BlockType, z.ZodObject<{ type: z.ZodLiteral<BlockType> }>>;
        const [first, ...rest] = Object.values(blockSchemas) as [z.ZodObject<{ type: z.ZodLiteral<BlockType> }>];
        const page = z.object({
            id: z.string().regex(/^[a-z][a-z0-9-]{0,79}$/u),
            kind: z.enum(['home', 'free', 'fixed', 'legal']),
            name: z.string().min(1).max(60),
            slug,
            enabled: z.boolean(),
            inMenu: z.boolean(),
            title: z.string().max(70),
            description: z.string().max(160),
            inSearch: z.boolean().optional(),
            image: z.string().max(80).optional(),
            blocks: z.array(z.discriminatedUnion('type', [first, ...rest])).max(maximumBlocks),
        });
        return z
            .object({
                version: z.literal(1),
                template: z.string().max(40),
                settings: websiteSettingsSchema,
                globals: z.object({
                    notice: blockSchemas.notice,
                    header: blockSchemas.header,
                    footer: blockSchemas.footer,
                    consent: blockSchemas.consent,
                }),
                pages: z.array(page).min(1).max(maximumPages),
                search: search.optional(),
                texts: z
                    .record(z.string().max(200), z.string().max(400))
                    .refine((texts) => Object.keys(texts).length <= maximumTexts, 'There are too many own texts.')
                    .optional(),
            })
            .superRefine((website, context) => {
                for (const { path, message } of this.structureErrors(website as unknown as IWebsite)) context.addIssue({ code: 'custom', path, message });
            }) as unknown as z.ZodType<IWebsite>;
    }

    private structureErrors(website: IWebsite): { path: (string | number)[]; message: string }[] {
        const errors: { path: (string | number)[]; message: string }[] = [];
        const ids = new Set<string>();
        const slugs = new Set<string>();
        const blockIds = new Set(Object.values(website.globals).map((block) => block.id));
        if (blockIds.size !== Object.keys(website.globals).length) errors.push({ path: ['globals'], message: 'Every block needs its own identifier.' });
        website.pages.forEach((page, index) => {
            const definition = pageDefinitions.find((candidate) => candidate.id === page.id);
            if (ids.has(page.id)) errors.push({ path: ['pages', index, 'id'], message: 'A page appears twice.' });
            ids.add(page.id);
            if (!definition && page.kind !== 'free') errors.push({ path: ['pages', index, 'kind'], message: 'An additional page has to be a free page.' });
            if (definition && definition.kind !== page.kind) errors.push({ path: ['pages', index, 'kind'], message: 'The kind of a standard page is fixed.' });
            if ((page.kind === 'home') !== (page.slug === ''))
                errors.push({ path: ['pages', index, 'slug'], message: 'Only the home page has an empty address.' });
            if (!definition?.record) {
                if (slugs.has(page.slug)) errors.push({ path: ['pages', index, 'slug'], message: 'Two pages share one address.' });
                slugs.add(page.slug);
            }
            errors.push(...this.blockErrors(page, definition?.blocks, ['pages', index, 'blocks'], blockIds));
        });
        for (const definition of pageDefinitions)
            if (definition.kind !== 'free' && !ids.has(definition.id)) errors.push({ path: ['pages'], message: `The page ${definition.id} is missing.` });
        return errors;
    }

    private blockErrors(page: IPage, structure: readonly BlockType[] | undefined, path: (string | number)[], ids: Set<string>) {
        const errors: { path: (string | number)[]; message: string }[] = [];
        page.blocks.forEach((block, index) => {
            if (ids.has(block.id)) errors.push({ path: [...path, index, 'id'], message: 'Every block needs its own identifier.' });
            ids.add(block.id);
            if (!structure && blockDefinition(block.type).placement !== 'free')
                errors.push({ path: [...path, index, 'type'], message: 'This block belongs to another page.' });
        });
        const actual = page.blocks.map((block) => block.type).sort();
        if (structure && actual.join() !== [...structure].sort().join()) errors.push({ path, message: 'The sections of this page are fixed.' });
        return errors;
    }

    // #endregion
}
