// #region Imports

import type { DesignId } from '@flamox365/design-model';
import { ArticleLayout } from './ArticleLayout.js';
import { ClassicLayout } from './ClassicLayout.js';
import { CompactLayout } from './CompactLayout.js';
import { FocusLayout } from './FocusLayout.js';
import type { IDocumentLayoutVersion } from './IDocumentLayoutVersion.js';
import { MagazineLayout } from './MagazineLayout.js';
import { SplitLayout } from './SplitLayout.js';
import { StageLayout } from './StageLayout.js';

// #endregion

/**
 * Every drawing of every design. The first entry is version 1. A visible change adds an entry and keeps the older ones, because issued documents still use them.
 *
 * @public
 */
export const documentLayoutVersions: Readonly<Record<DesignId, readonly IDocumentLayoutVersion[]>> = {
    stage: [{ fontSize: 13, leading: 20, rounding: 1.25, create: (context) => new StageLayout(context) }],
    split: [{ fontSize: 13, leading: 20, rounding: 1, create: (context) => new SplitLayout(context) }],
    focus: [{ fontSize: 13.5, leading: 21, rounding: 1.75, create: (context) => new FocusLayout(context) }],
    magazine: [{ fontSize: 13.5, leading: 20, rounding: 0.75, create: (context) => new MagazineLayout(context) }],
    article: [{ fontSize: 13, leading: 19, rounding: 1, create: (context) => new ArticleLayout(context) }],
    compact: [{ fontSize: 13, leading: 20, rounding: 1.75, create: (context) => new CompactLayout(context) }],
    classic: [{ fontSize: 13, leading: 20, rounding: 0.75, create: (context) => new ClassicLayout(context) }],
};
