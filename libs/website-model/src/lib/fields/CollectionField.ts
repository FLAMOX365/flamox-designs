// #region Imports

import { z } from 'zod';
import type { StarterTexts } from '../templates/StarterTexts.js';
import { Field, type IFieldOptions } from './Field.js';
import type { FieldValues } from './FieldValues.js';
import type { MissingContent } from './MissingContent.js';

// #endregion

/**
 * Options of a setting with repeatable entries.
 *
 * @public
 */
export interface ICollectionFieldOptions<TFields extends Readonly<Record<string, Field>>> extends IFieldOptions {
    /** The label of the button that adds an entry. */
    readonly addLabel: string;
    readonly limit: number;
    readonly fields: TFields;
    readonly value?: readonly FieldValues<TFields>[];
    /** Allows an empty list. */
    readonly optional?: boolean;
}

/**
 * Repeatable entries that each consist of several settings.
 *
 * @public
 */
export class CollectionField<TFields extends Readonly<Record<string, Field>>> extends Field<FieldValues<TFields>[]> {
    // #region Fields

    public readonly kind = 'collection';
    public readonly addLabel: string;
    public readonly limit: number;
    public readonly fields: TFields;
    public readonly optional: boolean;
    private readonly _value: readonly FieldValues<TFields>[];

    // #endregion

    // #region Ctor

    constructor(options: ICollectionFieldOptions<TFields>) {
        super(options);
        this.addLabel = options.addLabel;
        this.limit = options.limit;
        this.fields = options.fields;
        this.optional = options.optional ?? false;
        this._value = options.value ?? [];
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<FieldValues<TFields>[]> {
        const shape = Object.fromEntries(Object.entries(this.fields).map(([name, field]) => [name, field.schema]));
        return z.array(z.object(shape)).max(this.limit) as unknown as z.ZodType<FieldValues<TFields>[]>;
    }

    // #endregion

    // #region Methods

    public createValue(): FieldValues<TFields>[] {
        return structuredClone(this._value) as FieldValues<TFields>[];
    }

    public override translate(value: FieldValues<TFields>[], texts: StarterTexts): FieldValues<TFields>[] {
        return value.map(
            (entry) =>
                Object.fromEntries(
                    Object.entries(this.fields).map(([name, field]) => [name, field.translate((entry as Record<string, unknown>)[name], texts)]),
                ) as FieldValues<TFields>,
        );
    }

    public override missing(value: unknown): MissingContent | undefined {
        return this.optional || (Array.isArray(value) && value.length) ? undefined : 'entry';
    }

    // #endregion
}
