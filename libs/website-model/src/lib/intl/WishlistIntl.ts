import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The list of saved products.
 *
 * @public
 */
export class WishlistIntl extends ElementIntlBase {
    // #region Fields

    public title = 'Wish list';
    /** `{0}` is the number of saved products. */
    public entries = 'Wish list, entries: {0}';
    public save = 'Save';
    public saved = 'Saved';
    /** `{0}` is the product. */
    public saveItem = 'Save {0}';
    /** `{0}` is the product. */
    public removeItem = 'Stop saving {0}';
    public empty = 'Your wish list is empty';
    public heartHint = 'Tap the heart on a stove and you will find it here.';
    public bookmarkHint = 'Tap the bookmark on a stove and you will find it here.';
    public viewProducts = 'View stoves';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
