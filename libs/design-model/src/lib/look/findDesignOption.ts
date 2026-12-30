// #region Imports

import type { IDesignOption } from './IDesignOption.js';

// #endregion

/**
 * Finds a choice by its identifier.
 *
 * @public
 * @typeParam TOption - The kind of choice.
 * @param options - The choices of one property.
 * @param id - A stored identifier.
 * @returns The choice.
 * @throws A RangeError for an unknown identifier, so a caller never shows another look by accident.
 */
export function findDesignOption<TOption extends IDesignOption>(options: readonly TOption[], id: string): TOption {
    const option = options.find((candidate) => candidate.id === id);
    if (!option) throw new RangeError(`Unknown choice: ${id}.`);
    return option;
}
