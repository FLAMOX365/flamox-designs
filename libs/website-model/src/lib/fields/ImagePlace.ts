// #region Imports

import type { DesignId } from '@flamox365/design-model';

// #endregion

/**
 * The place of a website where an image stands. The design decides which shape it has there.
 *
 * @public
 */
export type ImagePlace = 'callToAction' | 'gallery' | 'hero' | 'introduction' | 'logo' | 'pageHead' | 'share' | 'site' | 'video';

/**
 * A size in CSS pixels.
 *
 * @public
 */
export interface IImageSize {
    readonly width: number;
    readonly height: number;
}

/**
 * The size of an image on a large screen and on a phone. An image that fills its place loses what does not fit in there.
 *
 * @public
 */
export interface IImagePlaceSize {
    readonly desktop: IImageSize;
    /** Missing for an image that no page shows itself. */
    readonly phone?: IImageSize;
}

type Measures = readonly [desktopWidth: number, desktopHeight: number, phoneWidth: number, phoneHeight: number];

/**
 * Measured in windows that are 1440 and 390 pixels wide. Texts of another length change some of them a little.
 * For a logo they are the largest size it can take, because it is never cut.
 */
const measures: Readonly<Record<Exclude<ImagePlace, 'share'>, Readonly<Record<DesignId, Measures>>>> = {
    logo: {
        classic: [240, 48, 170, 40],
        article: [240, 48, 170, 40],
        compact: [190, 38, 170, 40],
        focus: [280, 60, 170, 40],
        magazine: [340, 64, 170, 40],
        split: [240, 48, 170, 40],
        stage: [240, 48, 170, 40],
    },
    hero: {
        classic: [619, 481, 354, 275],
        article: [660, 413, 354, 221],
        compact: [300, 200, 364, 121],
        focus: [1080, 540, 354, 266],
        magazine: [1440, 594, 390, 330],
        split: [720, 740, 390, 293],
        stage: [1440, 820, 390, 600],
    },
    introduction: {
        classic: [574, 459, 354, 283],
        article: [450, 337, 275, 206],
        compact: [150, 200, 96, 128],
        focus: [760, 428, 354, 199],
        magazine: [901, 676, 354, 266],
        split: [720, 600, 390, 293],
        stage: [1440, 640, 390, 293],
    },
    callToAction: {
        classic: [720, 480, 390, 219],
        article: [574, 320, 354, 199],
        compact: [221, 203, 328, 109],
        focus: [1080, 360, 354, 199],
        magazine: [1440, 440, 390, 280],
        split: [720, 480, 390, 219],
        stage: [1440, 560, 390, 440],
    },
    gallery: {
        classic: [399, 299, 354, 266],
        article: [432, 324, 171, 128],
        compact: [417, 312, 103, 77],
        focus: [245, 184, 354, 266],
        magazine: [435, 326, 354, 266],
        split: [432, 324, 354, 266],
        stage: [419, 314, 354, 266],
    },
    video: {
        classic: [1220, 610, 354, 266],
        article: [900, 450, 354, 266],
        compact: [603, 302, 328, 246],
        focus: [760, 380, 354, 266],
        magazine: [1352, 676, 354, 266],
        split: [832, 416, 354, 266],
        stage: [1280, 640, 354, 266],
    },
    pageHead: {
        classic: [619, 433, 354, 248],
        article: [624, 312, 354, 177],
        compact: [300, 150, 328, 164],
        focus: [992, 496, 354, 266],
        magazine: [1352, 579, 354, 266],
        split: [720, 520, 390, 293],
        stage: [1440, 600, 390, 600],
    },
    site: {
        classic: [390, 258, 352, 233],
        article: [429, 214, 352, 176],
        compact: [110, 147, 110, 147],
        focus: [312, 208, 354, 236],
        magazine: [435, 543, 354, 266],
        split: [374, 249, 354, 236],
        stage: [411, 308, 354, 266],
    },
};

/**
 * Finds the size an image gets, so that somebody can cut it to fit before adding it.
 *
 * @param place - The place of the image.
 * @param design - The design of the website.
 *
 * @public
 */
export function imagePlaceSize(place: ImagePlace, design: DesignId): IImagePlaceSize {
    // Networks and messengers show this shape next to a shared link.
    if (place === 'share') return { desktop: { width: 1200, height: 630 } };
    const [width, height, phoneWidth, phoneHeight] = measures[place][design];
    return { desktop: { width, height }, phone: { width: phoneWidth, height: phoneHeight } };
}
