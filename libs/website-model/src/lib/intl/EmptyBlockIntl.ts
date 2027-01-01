import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * Sections without content, visible in the designer only.
 *
 * @public
 */
export class EmptyBlockIntl extends ElementIntlBase {
    // #region Fields

    public notice = 'This section is empty and does not appear on the website.';
    public text = 'Write some text.';
    public records = 'There is nothing to show here yet.';
    public choice = 'Choose at least one entry.';
    public entry = 'Add at least one entry.';
    public picture = 'Choose at least one image.';
    public video = 'Paste a link from YouTube or Vimeo.';
    /** Stands for the filters that depend on the products found. */
    public choices = 'Color, equipment and more';
    public filter = 'Visitors see the values as soon as there are matching stoves.';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
