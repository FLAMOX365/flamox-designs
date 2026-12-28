import type { IImage } from '@flamox365/website-model';

/** How a block shows an image. */
export interface IImageDisplay {
    /** Overrides the alternative text. Use an empty text for images that repeat a neighboring link. */
    readonly alt?: string;
    /** Loads the image right away because it is visible at first sight. */
    readonly eager?: boolean;
}

/** Collects the attributes of an `img` element. */
export function imageAttributes(image: IImage, { alt = image.alt, eager = false }: IImageDisplay = {}) {
    return {
        src: image.src,
        srcset: image.srcset,
        sizes: image.srcset ? '(max-width: 800px) 100vw, 50vw' : undefined,
        alt,
        width: image.width,
        height: image.height,
        loading: eager ? 'eager' : 'lazy',
        fetchpriority: eager ? 'high' : undefined,
        decoding: 'async',
    } as const;
}
