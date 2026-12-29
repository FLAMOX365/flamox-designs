// #region Imports

import type { z } from 'zod';
import type { IFieldAvailability } from './IFieldAvailability.js';
import type { IFieldContext } from './IFieldContext.js';
import type { IFieldRequirement } from './IFieldRequirement.js';
import type { IWebsiteReferences } from './IWebsiteReferences.js';

// #endregion

/**
 * Options that every setting shares.
 *
 * @public
 */
export interface IFieldOptions {
    readonly label: string;
    readonly hint?: string;
    readonly requires?: IFieldRequirement;
}

/**
 * One setting of a block.
 *
 * @remarks A field is the single source for the form in the designer, the validation of stored values and the TypeScript type of the property.
 *
 * @public
 */
export abstract class Field<TValue = unknown> {
    // #region Fields

    /** Selects the matching control in the designer. */
    public abstract readonly kind: string;
    public readonly label: string;
    public readonly hint: string | undefined;
    public readonly requires: IFieldRequirement | undefined;

    // #endregion

    // #region Ctor

    protected constructor(options: IFieldOptions) {
        this.label = options.label;
        this.hint = options.hint;
        this.requires = options.requires;
    }

    // #endregion

    // #region Properties

    /** Validates a stored value. */
    public abstract get schema(): z.ZodType<TValue>;

    // #endregion

    // #region Methods

    /**
     * Creates the value of a newly added block.
     *
     * @param references - The records the organization offers for selection.
     */
    public abstract createValue(references: IWebsiteReferences): TValue;

    /**
     * Tells whether the setting can currently have an effect.
     *
     * @param properties - All values of the block.
     * @param website - The website that contains the block.
     */
    public availability(properties: Readonly<Record<string, unknown>>, website: IFieldContext): IFieldAvailability {
        const { ignoredBy, reason, page, prices, property, equals } = this.requires ?? {};
        if (ignoredBy?.includes(website.settings.design)) return { available: false, reason };
        const required = page ? website.pages.find((candidate) => candidate.id === page) : undefined;
        if (required && !required.enabled) return { available: false, reason: `Dafür muss die Seite „${required.name}“ eingeschaltet sein.` };
        if (prices && !website.settings.prices) return { available: false, reason: 'Dafür müssen die Preise eingeschaltet sein.' };
        if (property && (equals === undefined ? !properties[property] : properties[property] !== equals)) return { available: false };
        return { available: true };
    }

    /**
     * Explains what the user has to do when the value is missing.
     *
     * @param _value - The stored value.
     * @param _references - The records the organization offers, as far as they are known.
     * @returns Nothing for a complete or optional value.
     */
    public missing(_value: unknown, _references?: IWebsiteReferences): string | undefined {
        return undefined;
    }

    // #endregion
}
