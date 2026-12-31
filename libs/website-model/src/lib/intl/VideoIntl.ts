import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * A video from another service.
 *
 * @public
 */
export class VideoIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Video';
    public load = 'Load video';
    /** `{0}` is the video service. */
    public notice = 'Only then is data sent to {0}.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
