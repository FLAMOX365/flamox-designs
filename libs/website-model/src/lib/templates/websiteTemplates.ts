// #region Imports

import { BusinessCardTemplate } from './BusinessCardTemplate.js';
import { CraftTemplate } from './CraftTemplate.js';
import { ExhibitionTemplate } from './ExhibitionTemplate.js';
import { PremiumTemplate } from './PremiumTemplate.js';
import { SitesTemplate } from './SitesTemplate.js';
import { StoveHouseTemplate } from './StoveHouseTemplate.js';
import { StudioTemplate } from './StudioTemplate.js';
import type { WebsiteTemplate } from './WebsiteTemplate.js';

// #endregion

/**
 * Every prepared website.
 *
 * @public
 */
export const websiteTemplates: readonly WebsiteTemplate[] = Object.freeze([
    new StudioTemplate(),
    new BusinessCardTemplate(),
    new ExhibitionTemplate(),
    new CraftTemplate(),
    new SitesTemplate(),
    new PremiumTemplate(),
    new StoveHouseTemplate(),
]);
