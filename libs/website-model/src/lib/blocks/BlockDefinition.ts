// #region Imports

import { z } from 'zod';
import type { Field } from '../fields/Field.js';
import type { FieldValues } from '../fields/FieldValues.js';
import type { IFieldContext } from '../fields/IFieldContext.js';
import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';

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

    // #endregion

    // #region Ctor

    constructor(options: IBlockDefinitionOptions<TFields>) {
        this.name = options.name;
        this.description = options.description;
        this.icon = options.icon;
        this.placement = options.placement;
        this.fields = options.fields;
        this._requiresText = options.requiresText ?? [];
    }

    // #endregion

    // #region Properties

    /**
     * Validates stored properties.
     *
     * @remarks A property that an older version did not know yet receives its initial value.
     */
    public get schema(): z.ZodType<FieldValues<TFields>> {
        const shape = Object.fromEntries(
            Object.entries(this.fields).map(([name, field]) => [name, field.schema.default(() => field.createValue({}) as never)]),
        );
        return z.object(shape) as unknown as z.ZodType<FieldValues<TFields>>;
    }

    // #endregion

    // #region Methods

    /** Creates the properties of a newly added block. */
    public createProperties(references: IWebsiteReferences = {}): FieldValues<TFields> {
        return Object.fromEntries(Object.entries(this.fields).map(([name, field]) => [name, field.createValue(references)])) as FieldValues<TFields>;
    }

    /**
     * Explains why the block has nothing to show.
     *
     * @param properties - All values of the block.
     * @param website - The website that contains the block.
     * @param references - The records the organization offers, as far as they are known.
     * @returns Nothing when the block appears on the website.
     */
    public emptyReason(properties: Readonly<Record<string, unknown>>, website: IFieldContext, references?: IWebsiteReferences): string | undefined {
        if (this._requiresText.length && !this._requiresText.some((name) => properties[name])) return 'Schreib einen Text.';
        return Object.entries(this.fields)
            .filter(([, field]) => field.availability(properties, website).available)
            .map(([name, field]) => field.missing(properties[name], references))
            .find((reason) => reason !== undefined);
    }

    // #endregion
}
