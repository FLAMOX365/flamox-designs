// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import type { ImagePlace } from './ImagePlace.js';

// #endregion

/**
 * One image, stored by its identifier. Identifiers of the starter images begin with `starter:`.
 *
 * @public
 */
export class ImageField extends Field<string> {
    // #region Fields

    public readonly kind = 'image';
    /** Where the website shows the image. */
    public readonly place: ImagePlace | undefined;
    private readonly _value: string;

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions & { readonly value?: string; readonly place?: ImagePlace }) {
        super(options);
        this.place = options.place;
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
