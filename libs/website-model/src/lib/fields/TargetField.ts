// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import { WebsiteTarget } from '../routes/WebsiteTarget.js';

// #endregion

/**
 * The destination of a button or link, which can also be an address of its own.
 *
 * @public
 */
export class TargetField extends Field<string> {
    // #region Fields

    public readonly kind = 'target';
    private readonly _value: string;

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions & { readonly value: string }) {
        super(options);
        this._value = options.value;
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<string> {
        return WebsiteTarget.linkSchema;
    }

    // #endregion

    // #region Methods

    public createValue(): string {
        return this._value;
    }

    // #endregion
}
