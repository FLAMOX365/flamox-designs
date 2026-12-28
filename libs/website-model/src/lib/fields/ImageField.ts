// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';

// #endregion

/**
 * One image, stored by its identifier. Identifiers of the starter images begin with `starter:`.
 *
 * @public
 */
export class ImageField extends Field<string> {
    // #region Fields

    public readonly kind = 'image';
    private readonly _value: string;

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions & { readonly value?: string }) {
        super(options);
        this._value = options.value ?? '';
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<string> {
        return z.string().max(200);
    }

    // #endregion

    // #region Methods

    public createValue(): string {
        return this._value;
    }

    // #endregion
}
