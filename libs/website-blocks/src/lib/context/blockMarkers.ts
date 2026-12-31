// #region Imports

import { blockDefinition, type IBlock } from '@flamox365/website-model';
import type { IBlockMarkers } from './blockProps.js';
import type { WebsiteContext } from './WebsiteContext.js';

// #endregion

const classicTones: Readonly<Record<string, string>> = {
    sites: 'tint',
    process: 'main',
    questions: 'soft',
    services: 'soft',
    manufacturers: 'soft',
    enquiry: 'plain',
    gallery: 'soft',
    costCalculator: 'tint',
    productFinder: 'tint',
    guide: 'plain',
};

/** Marks a block for the designer. Published pages stay free of internal identifiers. */
export function blockMarkers(block: IBlock, context: WebsiteContext): IBlockMarkers {
    return context.editing ? { 'data-block': block.id, 'data-type': block.type, 'data-name': blockDefinition(block.type).name } : {};
}

/** Turns the name of a block into its style class, for example `callToAction` into `block-call-to-action`. */
export function blockClass(block: IBlock): string {
    return `block-${block.type.replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`)}`;
}

/** Selects the background: the choice of the user or the default of the design. */
export function toneClass(block: IBlock, context: WebsiteContext): string | undefined {
    const tone = 'tone' in block.properties ? block.properties.tone : 'auto';
    if (tone !== 'auto') return `own-tone tone-${tone}`;
    const preset = context.settings.design === 'classic' ? classicTones[block.type] : undefined;
    return preset && `tone-${preset}`;
}
