// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';

// #endregion

/**
 * Turns something on or off.
 *
 * @public
 */
export class SwitchField extends Field<boolean> {
    // #region Fields

    public readonly kind = 'switch';
    private readonly _value: boolean;

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions & { readonly value?: boolean }) {
        super(options);
        this._value = options.value ?? false;
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<boolean> {
        return z.boolean();
    }

    // #endregion

    // #region Methods

    public createValue(): boolean {
        return this._value;
    }

    // #endregion
}
