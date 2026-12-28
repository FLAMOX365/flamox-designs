import type { Field } from './Field.js';

/**
 * Derives the stored values from a set of fields.
 *
 * @public
 */
export type FieldValues<TFields extends Readonly<Record<string, Field>>> = {
    -readonly [TName in keyof TFields]: TFields[TName] extends Field<infer TValue> ? TValue : never;
};
