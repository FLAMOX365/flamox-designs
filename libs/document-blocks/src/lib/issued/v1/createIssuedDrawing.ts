// #region Imports

import type { IssuedDocumentLayout, IssuedSealedDocumentDesign } from '@flamox365/document-model';
import type { IDocumentDrawing } from '../../IDocumentDrawing.js';
import type { DocumentLayout, IDocumentLayoutContext } from '../../layouts/DocumentLayout.js';
import { ArchLayout, ARCH_TRAITS } from './ArchLayout.js';
import { BannerLayout, BANNER_TRAITS } from './BannerLayout.js';
import { createIssuedStyle, type IIssuedLayoutTraits } from './createIssuedStyle.js';
import { GridLayout, GRID_TRAITS } from './GridLayout.js';
import { issuedTypefaces } from './issuedTypefaces.js';
import { MagazineLayout, MAGAZINE_TRAITS } from './MagazineLayout.js';
import { PersonalLayout, PERSONAL_TRAITS } from './PersonalLayout.js';
import { SplitLayout, SPLIT_TRAITS } from './SplitLayout.js';
import { StageLayout, STAGE_TRAITS } from './StageLayout.js';
import { TilesLayout, TILES_TRAITS } from './TilesLayout.js';

// #endregion

interface IIssuedLayout {
    readonly traits: IIssuedLayoutTraits;
    readonly create: (context: IDocumentLayoutContext) => DocumentLayout;
}

const layouts: Readonly<Record<IssuedDocumentLayout, IIssuedLayout>> = {
    STAGE: { traits: STAGE_TRAITS, create: (context) => new StageLayout(context) },
    BANNER: { traits: BANNER_TRAITS, create: (context) => new BannerLayout(context) },
    GRID: { traits: GRID_TRAITS, create: (context) => new GridLayout(context) },
    MAGAZINE: { traits: MAGAZINE_TRAITS, create: (context) => new MagazineLayout(context) },
    TILES: { traits: TILES_TRAITS, create: (context) => new TilesLayout(context) },
    SPLIT: { traits: SPLIT_TRAITS, create: (context) => new SplitLayout(context) },
    PERSONAL: { traits: PERSONAL_TRAITS, create: (context) => new PersonalLayout(context) },
    ARCH: { traits: ARCH_TRAITS, create: (context) => new ArchLayout(context) },
};

/**
 * Finds the drawing of a design that was sealed with the schema version 1.
 *
 * @public
 * @param design - The sealed design.
 * @returns The drawing, the same as on the day of issue.
 */
export function createIssuedDrawing(design: IssuedSealedDocumentDesign): IDocumentDrawing {
    const { font, layout } = design.settings;
    const { traits, create } = layouts[layout];
    return { typeface: issuedTypefaces[font === 'LAYOUT' ? traits.typeface : font], style: createIssuedStyle(design, traits), create };
}
