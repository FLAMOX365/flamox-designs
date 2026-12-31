import { ElementIntlBase } from '@pixel-brewery/mosaik-elements';

/**
 * The map with sites.
 *
 * @public
 */
export class MapIntl extends ElementIntlBase {
    // #region Fields

    public label = 'Map';
    public withSites = 'Map with locations';
    /** `{0}` names what the map shows. */
    public withPlaces = 'Map with {0}';
    public site = 'Location';
    public noSites = 'No locations';
    public showAll = 'Show everything';
    public zoomIn = 'Zoom in';
    public zoomOut = 'Zoom out';
    public loading = 'The map is loading';
    public failed = 'The map cannot be loaded right now.';
    public retry = 'Try again';
    public source = 'Source of the map';

    // #endregion

    // #region Ctor

    public constructor(locale?: string) {
        super(locale);
    }

    // #endregion
}
