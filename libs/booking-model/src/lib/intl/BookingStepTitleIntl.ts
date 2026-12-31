import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The questions above the steps.
 *
 * @public
 */
export class BookingStepTitleIntl extends ElementIntlBase {
    // #region Fields

    public contact = 'How can we reach you?';
    public time = 'When does it suit you?';
    public topic = 'What is it about?';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
