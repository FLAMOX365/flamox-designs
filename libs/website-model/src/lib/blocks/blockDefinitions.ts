// #region Imports

import type { FieldValues } from '../fields/FieldValues.js';
import type { BlockDefinition } from './BlockDefinition.js';
import { freeBlocks } from './freeBlocks.js';
import { globalBlocks } from './globalBlocks.js';
import { pageBlocks } from './pageBlocks.js';

// #endregion

/**
 * Every kind of block with its settings.
 *
 * @public
 */
export const blockDefinitions = Object.freeze({ ...globalBlocks, ...freeBlocks, ...pageBlocks });

/**
 * The name of a kind of block.
 *
 * @public
 */
export type BlockType = keyof typeof blockDefinitions;

/**
 * The name of a block that appears on every page.
 *
 * @public
 */
export type GlobalBlockType = keyof typeof globalBlocks;

/**
 * The stored properties of a kind of block.
 *
 * @public
 */
export type BlockProperties<TType extends BlockType> = (typeof blockDefinitions)[TType] extends BlockDefinition<infer TFields> ? FieldValues<TFields> : never;

/**
 * Finds the definition of a block.
 *
 * @public
 */
export function blockDefinition(type: BlockType): BlockDefinition {
    return blockDefinitions[type] as unknown as BlockDefinition;
}
