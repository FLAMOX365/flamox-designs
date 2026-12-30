// #region Imports

import type { DesignId } from '@flamox365/design-model';
import type { IEmailLayout } from '../models/IEmailLayout.js';
import { ArticleLayout } from './ArticleLayout.js';
import { ClassicLayout } from './ClassicLayout.js';
import { CompactLayout } from './CompactLayout.js';
import { FocusLayout } from './FocusLayout.js';
import { MagazineLayout } from './MagazineLayout.js';
import { SplitLayout } from './SplitLayout.js';
import { StageLayout } from './StageLayout.js';

// #endregion

/** The email of every design. A design without one does not compile. */
export const EMAIL_LAYOUTS: Readonly<Record<DesignId, IEmailLayout>> = {
    stage: StageLayout,
    split: SplitLayout,
    focus: FocusLayout,
    magazine: MagazineLayout,
    article: ArticleLayout,
    compact: CompactLayout,
    classic: ClassicLayout,
};
