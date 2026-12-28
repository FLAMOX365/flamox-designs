// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';

// #endregion

/**
 * Several images in a chosen order.
 *
 * @public
 */
export class ImageListField extends Field<string[]> {
    // #region Fields

    public readonly kind = 'images';
    private readonly _value: readonly string[];

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions & { readonly value?: readonly string[] }) {
        super(options);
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

    public override missing(value: unknown): string | undefined {
        return Array.isArray(value) && value.length ? undefined : 'Wähle mindestens ein Bild aus.';
    }

    // #endregion
}
