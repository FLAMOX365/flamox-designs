// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import type { IWebsiteReferences, ReferenceSource } from './IWebsiteReferences.js';
import type { MissingContent } from './MissingContent.js';

// #endregion

const maximumReferences = 200;

/**
 * Options of a setting that points to records of the organization.
 *
 * @public
 */
export interface IReferenceFieldOptions extends IFieldOptions {
    readonly source: ReferenceSource;
    /** How many records a new block selects. Without it the block starts with every record, including later ones. */
    readonly initial?: number;
    /** Turns an empty selection into a gap instead of showing every record. */
    readonly needsChoice?: boolean;
}

/**
 * Records of the organization in a chosen order, stored by their identifiers.
 *
 * @remarks An empty selection stands for every record, so a new record appears without another step. Only a setting that needs a choice treats it as missing.
 *
 * @public
 */
export class ReferenceField extends Field<string[]> {
    // #region Fields

    public readonly kind = 'reference';
    public readonly source: ReferenceSource;
    public readonly needsChoice: boolean;
    private readonly _initial: number;

    // #endregion

    // #region Ctor

    constructor(options: IReferenceFieldOptions) {
        super(options);
        this.source = options.source;
        this.needsChoice = options.needsChoice ?? false;
        this._initial = options.initial ?? 0;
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

    public override missing(value: unknown, references?: IWebsiteReferences): MissingContent | undefined {
        if (Array.isArray(value) && value.length) return undefined;
        // Without any record there is nothing to choose from.
        if (references?.[this.source]?.length === 0) return 'records';
        return this.needsChoice ? 'choice' : undefined;
    }

    // #endregion
}
