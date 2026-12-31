// #region Imports

import { PicturesIntl, type IImage, type StarterImageId } from '@flamox365/website-model';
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

/** The file, its half-size version for small screens and the label that describes the image. */
const files: Readonly<Record<StarterImageId, readonly [src: string, small: string, label: Exclude<keyof PicturesIntl, 'locale' | 'changes'>]>> = {
    'starter:building': [buildingUrl, buildingSmallUrl, 'building'],
    'starter:country-house': [countryHouseUrl, countryHouseSmallUrl, 'countryHouse'],
    'starter:dark-stone': [darkStoneUrl, darkStoneSmallUrl, 'darkStone'],
    'starter:day': [dayUrl, daySmallUrl, 'day'],
    'starter:evening': [eveningUrl, eveningSmallUrl, 'evening'],
    'starter:exhibition': [exhibitionUrl, exhibitionSmallUrl, 'exhibition'],
    'starter:flame': [flameUrl, flameSmallUrl, 'flame'],
    'starter:loft': [loftUrl, loftSmallUrl, 'loft'],
    'starter:new-building': [newBuildingUrl, newBuildingSmallUrl, 'newBuilding'],
    'starter:plan': [planUrl, planSmallUrl, 'plan'],
    'starter:reading': [readingUrl, readingSmallUrl, 'reading'],
    'starter:wood': [woodUrl, woodSmallUrl, 'wood'],
};

/** Finds the images of a new website, described in the language of the labels. */
export function starterPictures(intl: PicturesIntl): Readonly<Partial<Record<string, IImage>>> {
    return Object.fromEntries(
        Object.entries(files).map(([id, [src, small, label]]) => [
            id,
            { src, srcset: `${small} 768w, ${src} 1536w`, alt: intl[label], width: 1536, height: 1024 },
        ]),
    );
}

/**
 * The images of a new website by their identifier, for example for the image selection of the designer.
 *
 * @public
 */
export const starterImageUrls = starterPictures(new PicturesIntl());
