import type { IImage } from '@flamox365/website-model';

/** How a block shows an image. */
export interface IImageDisplay {
    /** Overrides the alternative text. Use an empty text for images that repeat a neighboring link. */
    readonly alt?: string;
    /** Loads the image right away because it is visible at first sight. */
    readonly eager?: boolean;
    /** Some designs show the image across the whole page. Images at first sight always count as wide. */
    readonly wide?: boolean;
}

/** Collects the attributes of an `img` element. */
export function imageAttributes(image: IImage, { alt = image.alt, eager = false, wide = eager }: IImageDisplay = {}) {
    return {
        src: image.src,
        srcset: image.srcset,
        sizes: image.srcset ? (wide ? '100vw' : '(max-width: 800px) 100vw, 50vw') : undefined,
        alt,
        width: image.width,
        height: image.height,
        loading: eager ? 'eager' : 'lazy',
        fetchpriority: eager ? 'high' : undefined,
        decoding: 'async',
    } as const;
}
