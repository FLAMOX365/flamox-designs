// #region Imports

import type { BlockProperties, BlockType, GlobalBlockType } from '../blocks/blockDefinitions.js';
import type { IWebsiteSettings } from '../theme/IWebsiteSettings.js';

// #endregion

/**
 * One block of a page.
 *
 * @public
 */
export interface IBlock<TType extends BlockType = BlockType> {
    readonly id: string;
    readonly type: TType;
    readonly enabled: boolean;
    readonly properties: BlockProperties<TType>;
}

/**
 * One page of a website.
 *
 * @remarks Home page and free pages accept any free block. The structure of fixed and legal pages belongs to their definition; users only turn sections on or off.
 *
 * @public
 */
export interface IPage {
    readonly id: string;
    readonly kind: 'home' | 'free' | 'fixed' | 'legal';
    readonly name: string;
    /** The address below the website, empty for the home page. */
    readonly slug: string;
    readonly enabled: boolean;
    readonly inMenu: boolean;
    /** Title and description for search engines. */
    readonly title: string;
    readonly description: string;
    /** The image others see when they share the page. Without one the website picks a fitting image. */
    readonly image?: string;
    readonly blocks: readonly IBlock[];
}

/**
 * The blocks that appear on every page.
 *
 * @public
 */
export type GlobalBlocks = { readonly [TType in GlobalBlockType]: IBlock<TType> };

/**
 * A complete website as the designer stores it.
 *
 * @public
 */
export interface IWebsite {
    /** The version of this format. */
    readonly version: 1;
    /** The template the website started from. */
    readonly template: string;
    readonly settings: IWebsiteSettings;
    readonly globals: GlobalBlocks;
    readonly pages: readonly IPage[];
    /** Own words for texts of the website itself. The key is a `WebsiteLabel`, for example `enquiry.send`; a missing or blank one keeps the usual words. */
    readonly texts?: Readonly<Record<string, string>>;
}
