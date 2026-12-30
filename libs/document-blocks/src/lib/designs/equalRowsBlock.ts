// #region Imports

import { boxBlock, columnsBlock, stackBlock, type IBoxStyle } from '../engine/blocks/arrangeBlocks.js';
import type { IDocumentBlock } from '../engine/blocks/IDocumentBlock.js';

// #endregion

/**
 * A block with its own surface or frame.
 *
 * @public
 */
export interface IDocumentTile {
    /**
     * The content.
     *
     * @public
     * @readonly
     */
    readonly block: IDocumentBlock;

    /**
     * The surface or frame around it.
     *
     * @public
     * @readonly
     */
    readonly box: IBoxStyle;
}

/**
 * Places tiles two by two. Both tiles of a row have the same height, and a single one takes the whole width.
 *
 * @public
 * @param gap - The distance between the tiles in pixels.
 * @param tiles - The tiles in reading order.
 * @returns The rows. A page break only happens between them.
 */
export function equalRowsBlock(gap: number, tiles: readonly IDocumentTile[]): IDocumentBlock {
    const rows: IDocumentBlock[] = [];
    for (let index = 0; index < tiles.length; index += 2) {
        const pair = tiles.slice(index, index + 2);
        rows.push({
            layout: (width) => {
                const own = (width - (pair.length - 1) * gap) / pair.length;
                const height = Math.max(...pair.map(({ block, box }) => boxBlock(block, box).layout(own).height));
                return columnsBlock(
                    gap,
                    pair.map(({ block, box }) => ({ block: boxBlock(block, { ...box, height }) })),
                ).layout(width);
            },
        });
    }
    return stackBlock(gap, rows);
}
