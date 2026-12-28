// #region Imports

import { z } from 'zod';
import { blockDefinition, blockDefinitions, type BlockType } from '../blocks/blockDefinitions.js';
import type { IFieldContext } from '../fields/IFieldContext.js';
import { websiteSettingsSchema } from '../theme/IWebsiteSettings.js';
import type { IBlock, IPage, IWebsite } from './IWebsite.js';
import { pageDefinitions } from './pageDefinitions.js';

// #endregion

const maximumPages = 80;
const maximumBlocks = 40;
const identifier = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,79}$/u);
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

    // #endregion

    // #region Ctor

    constructor() {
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
     * Reads a stored website and fills settings that did not exist yet when it was saved.
     *
     * @throws A ZodError that names every invalid value.
     */
    public parse(value: unknown): IWebsite {
        return this._schema.parse(value);
    }

    /**
     * Lists what keeps enabled sections from appearing.
     *
     * @returns One entry per empty section, for example to warn before publishing.
     */
    public emptyBlocks(website: IWebsite): { readonly page?: string; readonly block: string; readonly reason: string }[] {
        const inspect = (block: IBlock, page?: string) => {
            const reason = block.enabled ? this.emptyReason(block, website) : undefined;
            return reason ? [{ page, block: block.id, reason }] : [];
        };
        return [
            ...Object.values(website.globals).flatMap((block) => inspect(block as IBlock)),
            ...website.pages.filter((page) => page.enabled).flatMap((page) => page.blocks.flatMap((block) => inspect(block, page.id))),
        ];
    }

    /** Explains why a block has nothing to show. */
    public emptyReason(block: IBlock, website: IFieldContext): string | undefined {
        return blockDefinition(block.type).emptyReason(block.properties, website);
    }

    private createSchema(): z.ZodType<IWebsite> {
        const blockSchemas = Object.fromEntries(
            (Object.keys(blockDefinitions) as BlockType[]).map((type) => [
                type,
                z.object({ id: identifier, type: z.literal(type), enabled: z.boolean(), properties: blockDefinition(type).schema }),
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
