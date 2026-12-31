// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import type { IOption } from './IOption.js';
import type { MissingContent } from './MissingContent.js';

// #endregion

/**
 * Options of a setting with several selectable, fixed entries.
 *
 * @public
 */
export interface ISelectionFieldOptions<TValue extends string> extends IFieldOptions {
    readonly options: readonly IOption<TValue>[];
    /** Allows an empty selection. */
    readonly optional?: boolean;
}

/**
 * Any number of fixed entries in a chosen order. New blocks start with all of them.
 *
 * @public
 */
export class SelectionField<TValue extends string> extends Field<TValue[]> {
    // #region Fields

    public readonly kind = 'selection';
    public readonly options: readonly IOption<TValue>[];
    public readonly optional: boolean;

    // #endregion

    // #region Ctor

    constructor(options: ISelectionFieldOptions<TValue>) {
        super(options);
        this.options = options.options;
        this.optional = options.optional ?? false;
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<TValue[]> {
        return z.array(z.enum(this.options.map((option) => option.value) as [TValue, ...TValue[]])).max(this.options.length) as unknown as z.ZodType<TValue[]>;
    }

    // #endregion

    // #region Methods

    public createValue(): TValue[] {
        return this.options.map((option) => option.value);
    }

    public override missing(value: unknown): MissingContent | undefined {
        return this.optional || (Array.isArray(value) && value.length) ? undefined : 'choice';
    }

    // #endregion
}
