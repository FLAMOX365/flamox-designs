import type { BlockType, IBlock } from '@flamox365/website-model';
import type { WebsiteContext } from './WebsiteContext.js';

/** The properties of every block component. */
export interface IBlockProps<TType extends BlockType> {
    readonly block: IBlock<TType>;
    readonly context: WebsiteContext;
}

/** The attributes by which the designer finds a block. */
export interface IBlockMarkers {
    readonly 'data-block'?: string;
    readonly 'data-type'?: BlockType;
    /** The English name, until the designer sends the names in the language of the user. */
    readonly 'data-name'?: string;
}
