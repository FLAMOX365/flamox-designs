// #region Imports

import { IntlCollection, type IntlLabel } from '@flamox365/design-model';
import { EmailAwardsIntl } from './EmailAwardsIntl.js';
import { EmailContactIntl } from './EmailContactIntl.js';
import { EmailPlaceIntl } from './EmailPlaceIntl.js';
import { EmailReputationIntl } from './EmailReputationIntl.js';
import { EmailStepsIntl } from './EmailStepsIntl.js';

// #endregion

/**
 * The labels of the areas below a message. They are English until an application assigns its translations.
 *
 * @public
 */
export class EmailIntl extends IntlCollection {
    // #region Fields

    public readonly contact = new EmailContactIntl();
    public readonly steps = new EmailStepsIntl();
    public readonly reputation = new EmailReputationIntl();
    public readonly awards = new EmailAwardsIntl();
    public readonly place = new EmailPlaceIntl();

    // #endregion

    // #region Ctor

    public constructor(locale = 'en') {
        super();
        this.locale = locale;
    }

    // #endregion
}

/**
 * Names a text of an email, for example `contact.title`.
 *
 * @public
 */
export type EmailLabel = IntlLabel<EmailIntl>;
