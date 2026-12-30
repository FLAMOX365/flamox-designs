// #region Imports

import type { IMailAwardArea } from './IMailAwardArea.js';
import type { IMailContactArea } from './IMailContactArea.js';
import type { IMailPlaceArea } from './IMailPlaceArea.js';
import type { IMailRating } from './IMailRating.js';
import type { IMailSocialLink } from './IMailSocialLink.js';

// #endregion

/**
 * The areas below the message that are switched on and have something to show for this email.
 *
 * @public
 */
export interface IMailAreas {
    /**
     * The contact person.
     *
     * @public
     * @readonly
     */
    readonly contact: IMailContactArea | null;

    /**
     * What happens next, in this order.
     *
     * @public
     * @readonly
     */
    readonly steps: ReadonlyArray<string>;

    /**
     * The result of the customer survey.
     *
     * @public
     * @readonly
     */
    readonly rating: IMailRating | null;

    /**
     * The comment of a customer.
     *
     * @public
     * @readonly
     */
    readonly quote: string | null;

    /**
     * Seals, certificates and memberships.
     *
     * @public
     * @readonly
     */
    readonly awards: ReadonlyArray<IMailAwardArea>;

    /**
     * The location with its opening hours.
     *
     * @public
     * @readonly
     */
    readonly place: IMailPlaceArea | null;

    /**
     * Links to public pages of the organization.
     *
     * @public
     * @readonly
     */
    readonly social: ReadonlyArray<IMailSocialLink>;
}
