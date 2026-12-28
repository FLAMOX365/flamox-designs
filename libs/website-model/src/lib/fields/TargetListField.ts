// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import { WebsiteTarget } from '../routes/WebsiteTarget.js';

// #endregion

/**
 * Several destinations in a chosen order, shown with the names from the menu.
 *
 * @public
 */
export class TargetListField extends Field<string[]> {
    // #region Fields

    public readonly kind = 'targets';

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions) {
        super(options);
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<string[]> {
        return z.array(WebsiteTarget.schema).max(40);
    }

    // #endregion

    // #region Methods

    public createValue(): string[] {
        return [];
    }

    // #endregion
}
