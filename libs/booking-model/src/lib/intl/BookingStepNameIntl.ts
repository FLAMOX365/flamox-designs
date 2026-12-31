import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The short names of the steps.
 *
 * @public
 */
export class BookingStepNameIntl extends ElementIntlBase {
    // #region Fields

    public contact = 'Your details';
    public time = 'Time';
    public topic = 'Advice';
    public topicAndTime = 'Topic and time';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
