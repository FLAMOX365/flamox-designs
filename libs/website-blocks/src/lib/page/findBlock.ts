import type { BlockType, IBlock, IPage } from '@flamox365/website-model';

/** Finds an enabled section of a page with a fixed structure. */
export function findBlock<TType extends BlockType>(page: IPage, type: TType): IBlock<TType> | undefined {
    return page.blocks.find((block): block is IBlock<TType> => block.type === type && block.enabled);
}
