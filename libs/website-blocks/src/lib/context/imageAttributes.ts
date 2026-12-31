// #region Imports

import type { IImage } from '@flamox365/website-model';
import { reiconGallery } from '@pixel-brewery/mosaik-icons/reicon';

// #endregion

/** How a block shows an image. */
export interface IImageDisplay {
    /** Overrides the alternative text. Use an empty text for images that repeat a neighboring link. */
    readonly alt?: string;
    /** Loads the image right away because it is visible at first sight. */
    readonly eager?: boolean;
    /** The space the image gets. Images at first sight count as wide as the page. */
    readonly space?: keyof typeof spaces;
}

/** The part of the window an image fills on phones and on larger screens. The browser picks the file by it. */
const spaces = {
    /** Across the whole page, at least in some designs. */
    page: '100vw',
    /** Beside a text. */
    half: '(max-width: 800px) 100vw, 50vw',
    /** In a row of three or four, but alone on phones. */
    card: '(max-width: 800px) 100vw, 33vw',
    /** In a row of three or four, and in pairs on phones. A list shows many of them, so each one stays small even on sharp screens. */
    tile: '(max-width: 800px) 48vw, 320px',
} as const;

/** Stands in for a record without a picture. The drawing has no shape of its own, so it takes the size every design gives the picture. */
const placeholder = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><svg x="37%" y="37%" width="26%" height="26%" viewBox="0 0 24 24" opacity=".7">${reiconGallery.body.replaceAll('currentColor', '#8c857c')}</svg></svg>`,
)}`;

/** Collects the attributes of an `img` element. A picture without an address becomes a neutral placeholder. */
export function imageAttributes(image: IImage, { alt = image.alt, eager = false, space = eager ? 'page' : 'half' }: IImageDisplay = {}) {
    return {
        src: image.src || placeholder,
        srcset: image.srcset,
        sizes: image.srcset ? spaces[space] : undefined,
        alt: image.src ? alt : '',
        width: image.width,
        height: image.height,
        loading: eager ? 'eager' : 'lazy',
        fetchpriority: eager ? 'high' : undefined,
        decoding: 'async',
    } as const;
}

/** The smallest file of an image. The overview has usually loaded it already, so it can stand in until the large one is there. */
export function previewStyle({ srcset }: IImage): string | undefined {
    const [preview] = srcset?.split(' ') ?? [];
    return preview && `background-image: url("${preview}")`;
}
