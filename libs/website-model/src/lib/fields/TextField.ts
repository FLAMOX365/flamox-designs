// #region Imports

import { z } from 'zod';
import type { StarterTexts } from '../templates/StarterTexts.js';
import { Field, type IFieldOptions } from './Field.js';

// #endregion

/**
 * Options of a text setting.
 *
 * @public
 */
export interface ITextFieldOptions extends IFieldOptions {
    readonly maxLength: number;
    readonly value?: string;
    /** Shows several lines. */
    readonly multiline?: boolean;
}

/**
 * Plain text. Blocks always escape it; line breaks become paragraphs.
 *
 * @public
 */
export class TextField extends Field<string> {
    // #region Fields

    public readonly kind = 'text';
    public readonly maxLength: number;
    public readonly multiline: boolean;
    private readonly _value: string;

    // #endregion

    // #region Ctor

    constructor(options: ITextFieldOptions) {
        super(options);
        this.maxLength = options.maxLength;
        this.multiline = options.multiline ?? false;
        this._value = options.value ?? '';
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<string> {
        return z.string().max(this.maxLength);
    }

    // #endregion

    // #region Methods

    public createValue(): string {
        return this._value;
    }

    public override translate(value: string, texts: StarterTexts): string {
        return texts[value] ?? value;
    }

    // #endregion
}
