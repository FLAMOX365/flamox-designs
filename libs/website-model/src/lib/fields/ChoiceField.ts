// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import type { IOption } from './IOption.js';

// #endregion

/**
 * Options of a setting with fixed alternatives.
 *
 * @public
 */
export interface IChoiceFieldOptions<TValue extends string> extends IFieldOptions {
    readonly options: readonly IOption<TValue>[];
    readonly value: NoInfer<TValue>;
    /** Shows a list instead of tiles. */
    readonly compact?: boolean;
}

/**
 * Exactly one of several fixed alternatives.
 *
 * @public
 */
export class ChoiceField<TValue extends string> extends Field<TValue> {
    // #region Fields

    public readonly kind = 'choice';
    public readonly options: readonly IOption<TValue>[];
    public readonly compact: boolean;
    private readonly _value: TValue;

    // #endregion

    // #region Ctor

    constructor(options: IChoiceFieldOptions<TValue>) {
        super(options);
        this.options = options.options;
        this.compact = options.compact ?? false;
        this._value = options.value;
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<TValue> {
        return z.enum(this.options.map((option) => option.value) as [TValue, ...TValue[]]) as unknown as z.ZodType<TValue>;
    }

    // #endregion

    // #region Methods

    public createValue(): TValue {
        return this._value;
    }

    // #endregion
}
