// #region Imports

import type { IImage, StarterImageId } from '@flamox365/website-model';
import buildingSmallUrl from './starter/building-small.webp?url&no-inline';
import buildingUrl from './starter/building.webp?url&no-inline';
import countryHouseSmallUrl from './starter/country-house-small.webp?url&no-inline';
import countryHouseUrl from './starter/country-house.webp?url&no-inline';
import darkStoneSmallUrl from './starter/dark-stone-small.webp?url&no-inline';
import darkStoneUrl from './starter/dark-stone.webp?url&no-inline';
import daySmallUrl from './starter/day-small.webp?url&no-inline';
import dayUrl from './starter/day.webp?url&no-inline';
import eveningSmallUrl from './starter/evening-small.webp?url&no-inline';
import eveningUrl from './starter/evening.webp?url&no-inline';
import exhibitionSmallUrl from './starter/exhibition-small.webp?url&no-inline';
import exhibitionUrl from './starter/exhibition.webp?url&no-inline';
import flameSmallUrl from './starter/flame-small.webp?url&no-inline';
import flameUrl from './starter/flame.webp?url&no-inline';
import loftSmallUrl from './starter/loft-small.webp?url&no-inline';
import loftUrl from './starter/loft.webp?url&no-inline';
import newBuildingSmallUrl from './starter/new-building-small.webp?url&no-inline';
import newBuildingUrl from './starter/new-building.webp?url&no-inline';
import planSmallUrl from './starter/plan-small.webp?url&no-inline';
import planUrl from './starter/plan.webp?url&no-inline';
import readingSmallUrl from './starter/reading-small.webp?url&no-inline';
import readingUrl from './starter/reading.webp?url&no-inline';
import woodSmallUrl from './starter/wood-small.webp?url&no-inline';
import woodUrl from './starter/wood.webp?url&no-inline';

// #endregion

/** Small screens load the half-size file. */
const picture = (src: string, small: string, alt: string): IImage => ({ src, srcset: `${small} 768w, ${src} 1536w`, alt, width: 1536, height: 1024 });

const images: Readonly<Record<StarterImageId, IImage>> = {
    'starter:building': picture(buildingUrl, buildingSmallUrl, 'Ofengeschäft am Abend mit erleuchteten Schaufenstern'),
    'starter:country-house': picture(countryHouseUrl, countryHouseSmallUrl, 'Gemauerter Kamin im Landhaus'),
    'starter:dark-stone': picture(darkStoneUrl, darkStoneSmallUrl, 'Breiter Kamin in einer Wand aus dunklem Stein'),
    'starter:day': picture(dayUrl, daySmallUrl, 'Specksteinofen in einem hellen Wohnraum'),
    'starter:evening': picture(eveningUrl, eveningSmallUrl, 'Abend am Kaminofen'),
    'starter:exhibition': picture(exhibitionUrl, exhibitionSmallUrl, 'Ausstellung mit mehreren Öfen'),
    'starter:flame': picture(flameUrl, flameSmallUrl, 'Feuer aus der Nähe'),
    'starter:loft': picture(loftUrl, loftSmallUrl, 'Loft mit Panoramafeuer'),
    'starter:new-building': picture(newBuildingUrl, newBuildingSmallUrl, 'Weißer Pelletofen im Neubau'),
    'starter:plan': picture(planUrl, planSmallUrl, 'Grundriss mit eingezeichnetem Ofen'),
    'starter:reading': picture(readingUrl, readingSmallUrl, 'Leseabend am Kaminofen'),
    'starter:wood': picture(woodUrl, woodSmallUrl, 'Gestapeltes Holz'),
};

/**
 * The images of a new website by their identifier, for example for the image selection of the designer.
 *
 * @public
 */
export const starterImageUrls: Readonly<Partial<Record<string, IImage>>> = images;
