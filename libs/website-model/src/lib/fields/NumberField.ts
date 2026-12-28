// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';

// #endregion

/**
 * Options of a number setting.
 *
 * @public
 */
export interface INumberFieldOptions extends IFieldOptions {
    readonly minimum: number;
    readonly maximum: number;
    readonly value: number;
}

/**
 * A number within fixed limits.
 *
 * @public
 */
export class NumberField extends Field<number> {
    // #region Fields

    public readonly kind = 'number';
    public readonly minimum: number;
    public readonly maximum: number;
    private readonly _value: number;

    // #endregion

    // #region Ctor

    constructor(options: INumberFieldOptions) {
        super(options);
        this.minimum = options.minimum;
        this.maximum = options.maximum;
        this._value = options.value;
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<number> {
        return z.number().min(this.minimum).max(this.maximum);
    }

    // #endregion

    // #region Methods

    public createValue(): number {
        return this._value;
    }

    // #endregion
}
