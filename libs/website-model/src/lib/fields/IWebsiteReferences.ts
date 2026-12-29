import type { IOption } from './IOption.js';

/**
 * Records of the organization that blocks can point to. Exhibits are the products that stand at a site.
 *
 * @public
 */
export type ReferenceSource = 'products' | 'exhibits' | 'categories' | 'manufacturers' | 'series' | 'services' | 'projects' | 'sites' | 'people' | 'posts';

/**
 * The records an organization currently offers for selection.
 *
 * @public
 */
export type IWebsiteReferences = Readonly<Partial<Record<ReferenceSource, readonly IOption[]>>>;
