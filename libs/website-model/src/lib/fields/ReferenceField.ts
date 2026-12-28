// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import type { IWebsiteReferences, ReferenceSource } from './IWebsiteReferences.js';

// #endregion

const maximumReferences = 200;

/**
 * Options of a setting that points to records of the organization.
 *
 * @public
 */
export interface IReferenceFieldOptions extends IFieldOptions {
    readonly source: ReferenceSource;
    /** How many records a new block selects. */
    readonly initial?: number;
}

/**
 * Records of the organization in a chosen order, stored by their identifiers.
 *
 * @public
 */
export class ReferenceField extends Field<string[]> {
    // #region Fields

    public readonly kind = 'reference';
    public readonly source: ReferenceSource;
    private readonly _initial: number;

    // #endregion

    // #region Ctor

    constructor(options: IReferenceFieldOptions) {
        super(options);
        this.source = options.source;
        this._initial = options.initial ?? maximumReferences;
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<string[]> {
        return z.array(z.string().min(1).max(120)).max(maximumReferences);
    }

    // #endregion

    // #region Methods

    public createValue(references: IWebsiteReferences): string[] {
        return (references[this.source] ?? []).slice(0, this._initial).map((reference) => reference.value);
    }

    public override missing(value: unknown): string | undefined {
        return Array.isArray(value) && value.length ? undefined : 'Wähle mindestens einen Eintrag aus.';
    }

    // #endregion
}
