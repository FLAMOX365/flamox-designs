import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The kinds of awards.
 *
 * @public
 */
export class BookingAwardKindIntl extends ElementIntlBase {
    // #region Fields

    public ASSOCIATION_MEMBER = 'Trade association member';
    public CERTIFICATE = 'Certificate';
    public GUILD_BUSINESS = 'Guild member business';
    public MASTER_BUSINESS = 'Master craftsman business';
    public OTHER = 'Award';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
