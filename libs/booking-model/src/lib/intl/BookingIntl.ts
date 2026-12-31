// #region Imports

import { IntlCollection, type IntlLabel } from '@flamox365/design-model';
import { BookingActionsIntl } from './BookingActionsIntl.js';
import { BookingAdvisorIntl } from './BookingAdvisorIntl.js';
import { BookingAppointmentIntl } from './BookingAppointmentIntl.js';
import { BookingAwardKindIntl } from './BookingAwardKindIntl.js';
import { BookingConfirmationIntl } from './BookingConfirmationIntl.js';
import { BookingConfirmationTextIntl } from './BookingConfirmationTextIntl.js';
import { BookingConfirmationTitleIntl } from './BookingConfirmationTitleIntl.js';
import { BookingFormIntl } from './BookingFormIntl.js';
import { BookingHeroIntl } from './BookingHeroIntl.js';
import { BookingHowItWorksIntl } from './BookingHowItWorksIntl.js';
import { BookingManageIntl } from './BookingManageIntl.js';
import { BookingPageIntl } from './BookingPageIntl.js';
import { BookingQuestionsIntl } from './BookingQuestionsIntl.js';
import { BookingSalutationIntl } from './BookingSalutationIntl.js';
import { BookingSampleIntl } from './BookingSampleIntl.js';
import { BookingSampleTopicIntl } from './BookingSampleTopicIntl.js';
import { BookingSlotsIntl } from './BookingSlotsIntl.js';
import { BookingStatusIntl } from './BookingStatusIntl.js';
import { BookingStepNameIntl } from './BookingStepNameIntl.js';
import { BookingStepTitleIntl } from './BookingStepTitleIntl.js';
import { BookingTopicIntl } from './BookingTopicIntl.js';
import { BookingTrustIntl } from './BookingTrustIntl.js';

// #endregion

/**
 * The labels of the booking pages. They are English until an application assigns its translations.
 *
 * @public
 */
export class BookingIntl extends IntlCollection {
    // #region Fields

    public readonly page = new BookingPageIntl();
    public readonly hero = new BookingHeroIntl();
    public readonly actions = new BookingActionsIntl();
    public readonly stepName = new BookingStepNameIntl();
    public readonly stepTitle = new BookingStepTitleIntl();
    public readonly topic = new BookingTopicIntl();
    public readonly advisor = new BookingAdvisorIntl();
    public readonly slots = new BookingSlotsIntl();
    public readonly form = new BookingFormIntl();
    public readonly salutation = new BookingSalutationIntl();
    public readonly appointment = new BookingAppointmentIntl();
    public readonly confirmation = new BookingConfirmationIntl();
    public readonly confirmationTitle = new BookingConfirmationTitleIntl();
    public readonly confirmationText = new BookingConfirmationTextIntl();
    public readonly status = new BookingStatusIntl();
    public readonly manage = new BookingManageIntl();
    public readonly questions = new BookingQuestionsIntl();
    public readonly howItWorks = new BookingHowItWorksIntl();
    public readonly trust = new BookingTrustIntl();
    public readonly awardKind = new BookingAwardKindIntl();
    public readonly sample = new BookingSampleIntl();
    public readonly sampleTopic = new BookingSampleTopicIntl();

    // #endregion

    // #region Ctor

    public constructor(locale = 'en') {
        super();
        this.locale = locale;
    }

    // #endregion
}

/**
 * Names a text of the booking pages, for example `actions.back`.
 *
 * @public
 */
export type BookingLabel = IntlLabel<BookingIntl>;
