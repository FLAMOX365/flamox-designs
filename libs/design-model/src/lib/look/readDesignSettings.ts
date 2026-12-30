// #region Imports

import type { z } from 'zod';

// #endregion

/**
 * Stored settings as far as this version of the packages understands them.
 *
 * @public
 * @typeParam TSettings - The settings of one medium.
 */
export interface IDesignSettingsReading<TSettings> {
    /**
     * Complete and valid settings.
     *
     * @public
     * @readonly
     */
    readonly settings: TSettings;

    /**
     * The names of the settings whose stored value is not valid. They have their default.
     *
     * @public
     * @readonly
     */
    readonly replacedFields: readonly string[];
}

/**
 * Reads settings that another version may have written. Every setting is read on its own, so an unreadable one only loses itself. A missing one has its default.
 *
 * @public
 * @typeParam TSettings - The settings of one medium.
 * @param shape - The schema of every setting.
 * @param defaults - The settings of a look that was never designed.
 * @param stored - The stored value.
 * @returns The settings and what had to be replaced.
 */
export function readDesignSettings<TSettings extends object>(
    shape: Readonly<Record<keyof NoInfer<TSettings> & string, z.ZodType>>,
    defaults: Readonly<TSettings>,
    stored: unknown,
): IDesignSettingsReading<TSettings> {
    const fields = Object.entries<z.ZodType>(shape);
    if (typeof stored !== 'object' || stored === null) return { settings: defaults, replacedFields: fields.map(([name]) => name) };
    const values: Readonly<Record<string, unknown>> = { ...stored };
    const results = fields.filter(([name]) => values[name] !== undefined).map(([name, schema]) => ({ name, result: schema.safeParse(values[name]) }));
    const readable = results.flatMap(({ name, result }) => (result.success ? [[name, result.data] as const] : []));
    return {
        settings: { ...defaults, ...Object.fromEntries(readable) },
        replacedFields: results.filter(({ result }) => !result.success).map(({ name }) => name),
    };
}
