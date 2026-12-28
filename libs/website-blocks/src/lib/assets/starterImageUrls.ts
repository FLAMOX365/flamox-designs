// #region Imports

import type { IImage, StarterImageId } from '@flamox365/website-model';
import buildingUrl from './starter/building.svg?url&no-inline';
import countryHouseUrl from './starter/country-house.svg?url&no-inline';
import dayUrl from './starter/day.svg?url&no-inline';
import eveningUrl from './starter/evening.svg?url&no-inline';
import exhibitionUrl from './starter/exhibition.svg?url&no-inline';
import flameUrl from './starter/flame.svg?url&no-inline';
import loftUrl from './starter/loft.svg?url&no-inline';
import newBuildingUrl from './starter/new-building.svg?url&no-inline';
import planUrl from './starter/plan.svg?url&no-inline';
import woodUrl from './starter/wood.svg?url&no-inline';

// #endregion

const drawing = (src: string, alt: string, height = 1000): IImage => ({ src, alt, width: 1600, height });

const images: Readonly<Record<StarterImageId, IImage>> = {
    'starter:evening': drawing(eveningUrl, 'Abend am Kaminofen'),
    'starter:day': drawing(dayUrl, 'Heller Wohnraum mit Ofen'),
    'starter:loft': drawing(loftUrl, 'Loft mit Panoramafeuer'),
    'starter:country-house': drawing(countryHouseUrl, 'Kamin im Landhaus'),
    'starter:new-building': drawing(newBuildingUrl, 'Ofen im Neubau'),
    'starter:exhibition': drawing(exhibitionUrl, 'Ausstellung mit mehreren Öfen'),
    'starter:flame': drawing(flameUrl, 'Feuer aus der Nähe', 900),
    'starter:wood': drawing(woodUrl, 'Gestapeltes Holz'),
    'starter:plan': drawing(planUrl, 'Grundriss mit eingezeichnetem Ofen'),
    'starter:building': drawing(buildingUrl, 'Geschäft am Abend'),
};

/**
 * The drawn images of a new website by their identifier, for example for the image selection of the designer.
 *
 * @public
 */
export const starterImageUrls: Readonly<Partial<Record<string, IImage>>> = images;
