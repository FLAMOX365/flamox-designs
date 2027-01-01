// #region Imports

import { z } from 'zod';
import type { Field } from '../fields/Field.js';
import type { FieldValues } from '../fields/FieldValues.js';
import type { IFieldContext } from '../fields/IFieldContext.js';
import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import type { MissingContent } from '../fields/MissingContent.js';
import type { StarterTexts } from '../templates/StarterTexts.js';

// #endregion

/**
 * The settings of a block by property name.
 *
 * @public
 */
export type BlockFields = Readonly<Record<string, Field>>;

/**
 * Where a block belongs: `free` blocks can be added to the home page and free pages, `fixed` blocks belong to one page, `global` blocks appear on every page.
 *
 * @public
 */
export type BlockPlacement = 'free' | 'fixed' | 'global';

/**
 * Describes a block for the designer.
 *
 * @public
 */
export interface IBlockDefinitionOptions<TFields extends BlockFields> {
    readonly name: string;
    readonly description: string;
    /** The name of the symbol in the designer. */
    readonly icon: string;
    readonly placement: BlockPlacement;
    readonly fields: TFields;
    /** Texts of which at least one must be filled. */
    readonly requiresText?: readonly (keyof TFields & string)[];
    /** Turns the properties of an older version into those of this one. It also receives properties that are already up to date. */
    readonly upgrade?: (properties: Readonly<Record<string, unknown>>) => Readonly<Record<string, unknown>>;
}

/**
 * What a block still needs before it appears on the website.
 *
 * @public
 */
export interface IMissingContent {
    /** The property that has nothing to show. */
    readonly property: string;
    readonly reason: MissingContent;
}

/**
 * Everything the designer, the API and the website need to know about one kind of block.
 *
 * @public
 */
export class BlockDefinition<TFields extends BlockFields = BlockFields> {
    // #region Fields

    public readonly name: string;
    public readonly description: string;
    public readonly icon: string;
    public readonly placement: BlockPlacement;
    public readonly fields: TFields;
    private readonly _requiresText: readonly string[];
    private readonly _upgrade: IBlockDefinitionOptions<TFields>['upgrade'];

    // #endregion

    // #region Ctor

    constructor(options: IBlockDefinitionOptions<TFields>) {
        this.name = options.name;
        this.description = options.description;
        this.icon = options.icon;
        this.placement = options.placement;
        this.fields = options.fields;
        this._requiresText = options.requiresText ?? [];
        this._upgrade = options.upgrade;
    }

    // #endregion

    // #region Methods

    /** Turns stored properties of an older version into those of this one, before they are validated. */
    public upgrade(properties: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>> {
        return this._upgrade?.(properties) ?? properties;
    }

    /**
     * Validates stored properties.
     *
     * @remarks A property that an older version did not know yet receives its initial value.
     *
     * @param texts - The starter texts in the language of the website.
     */
    public createSchema(texts: StarterTexts = {}): z.ZodType<FieldValues<TFields>> {
        const shape = Object.fromEntries(
            Object.entries(this.fields).map(([name, field]) => [name, field.schema.default(() => field.translate(field.createValue({}), texts) as never)]),
        );
        return z.object(shape) as unknown as z.ZodType<FieldValues<TFields>>;
    }

    /**
     * Creates the properties of a newly added block.
     *
     * @param references - The records the organization offers.
     * @param texts - The starter texts in the language of the website.
     */
    public createProperties(references: IWebsiteReferences = {}, texts: StarterTexts = {}): FieldValues<TFields> {
        const values = Object.fromEntries(Object.entries(this.fields).map(([name, field]) => [name, field.createValue(references)]));
        return this.translate(values as FieldValues<TFields>, texts);
    }

    /** Writes the starter texts among the properties in the language of the website. */
    public translate(properties: FieldValues<TFields>, texts: StarterTexts): FieldValues<TFields> {
        const values: Readonly<Record<string, unknown>> = properties;
        return Object.fromEntries(Object.entries(this.fields).map(([name, field]) => [name, field.translate(values[name], texts)])) as FieldValues<TFields>;
    }

    /**
     * Finds what keeps the block from appearing.
     *
     * @param properties - All values of the block.
     * @param website - The website that contains the block.
     * @param references - The records the organization offers, as far as they are known.
     * @returns Nothing when the block appears on the website.
     */
    public findMissing(properties: Readonly<Record<string, unknown>>, website: IFieldContext, references?: IWebsiteReferences): IMissingContent | undefined {
        const [text] = this._requiresText;
        if (text !== undefined && !this._requiresText.some((name) => properties[name])) return { property: text, reason: 'text' };
        for (const [property, field] of Object.entries(this.fields)) {
            const reason = field.availability(properties, website).available ? field.missing(properties[property], references) : undefined;
            if (reason !== undefined) return { property, reason };
        }
        return undefined;
    }

    /** Explains why the block has nothing to show; see {@link BlockDefinition.findMissing}. */
    public emptyReason(properties: Readonly<Record<string, unknown>>, website: IFieldContext, references?: IWebsiteReferences): MissingContent | undefined {
        return this.findMissing(properties, website, references)?.reason;
    }

    // #endregion
}
