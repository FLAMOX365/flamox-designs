import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * A section with projects.
 *
 * @public
 */
export class ProjectsIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Projects';
    public next = 'Next projects';
    public previous = 'Previous projects';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
