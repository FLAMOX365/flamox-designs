// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';

// #endregion

/**
 * An optional calendar day in the form `YYYY-MM-DD`.
 *
 * @public
 */
export class DateField extends Field<string> {
    // #region Fields

    public readonly kind = 'date';

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions) {
        super(options);
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<string> {
        return z.union([z.literal(''), z.iso.date()]);
    }

    // #endregion

    // #region Methods

    public createValue(): string {
        return '';
    }

    // #endregion
}
