// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import type { ImagePlace } from './ImagePlace.js';
import type { MissingContent } from './MissingContent.js';

// #endregion

/**
 * Several images in a chosen order.
 *
 * @public
 */
export class ImageListField extends Field<string[]> {
    // #region Fields

    public readonly kind = 'images';
    /** Where the website shows the images. */
    public readonly place: ImagePlace | undefined;
    /** Whether the block works without pictures. */
    public readonly optional: boolean;
    private readonly _value: readonly string[];

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions & { readonly value?: readonly string[]; readonly optional?: boolean; readonly place?: ImagePlace }) {
        super(options);
        this.place = options.place;
        this.optional = options.optional ?? false;
        this._value = options.value ?? [];
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<string[]> {
        return z.array(z.string().min(1).max(200)).max(60);
    }

    // #endregion

    // #region Methods

    public createValue(): string[] {
        return [...this._value];
    }

    public override missing(value: unknown): MissingContent | undefined {
        return this.optional || (Array.isArray(value) && value.length) ? undefined : 'picture';
    }

    // #endregion
}
