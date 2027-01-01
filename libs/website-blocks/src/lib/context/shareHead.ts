// #region Imports

import { pageDefinitions, type IImage } from '@flamox365/website-model';
import type { WebsiteContext } from './WebsiteContext.js';

// #endregion

type Property = readonly [name: string, content: string];

/** The picture of a shared link with what other services have to know about it. */
interface ISharedPicture {
    readonly src: string;
    readonly type?: string;
    readonly width?: number;
    readonly height?: number;
}

/**
 * Collects what messengers and social networks show for a shared link.
 *
 * @param origin - The origin of pictures without a complete address.
 * @param address - The complete address of the page. A page inside of the designer has none.
 */
export async function shareHead(
    context: WebsiteContext,
    origin: string,
    address?: string,
): Promise<{ readonly properties: readonly Property[]; readonly image?: string }> {
    const { company, intl, page, settings, title, description } = context;
    const record = pageDefinitions.find(({ id }) => id === page.id)?.record;
    const picture = await context.shareImage();
    const file = picture && sharedPicture(picture);
    const image = file && new URL(file.src, origin).href;
    const post = record === 'post' ? context.post : undefined;
    const price = record === 'product' && settings.prices ? context.product.price : null;
    const properties: readonly (readonly [string, string | number | null | undefined])[] = [
        ['og:type', post ? 'article' : price === null ? 'website' : 'product'],
        ['og:title', title],
        ['og:description', description],
        ['og:site_name', company.name],
        ['og:locale', territory(intl.locale)],
        ['og:url', address],
        ['og:image', image],
        ['og:image:type', file?.type],
        ['og:image:width', file?.width],
        ['og:image:height', file?.height],
        ['og:image:alt', picture?.alt],
        ['article:published_time', post?.publishedOn],
        ['article:modified_time', post?.updatedOn],
        ['product:price:amount', price],
        ['product:price:currency', price === null ? undefined : 'EUR'],
    ];
    const isKnown = (value: string | number | null | undefined) => value !== undefined && value !== null && value !== '';
    return { properties: properties.filter(([, content]) => isKnown(content)).map(([name, content]) => [name, String(content)]), image };
}

/** Not every messenger shows modern image formats, so a prepared JPEG comes first. */
function sharedPicture({ src, shareSrc, width, height }: IImage): ISharedPicture {
    if (shareSrc) return { src: shareSrc, type: 'image/jpeg', width: 1200, height: 630 };
    const [, ending] = /\.(webp|jpe?g|png)(?:$|\?)/iu.exec(src) ?? [];
    return { src, type: ending && `image/${ending.toLowerCase().replace('jpg', 'jpeg')}`, width, height };
}

/** Writes a language with its most common country, for example `de_DE`. */
function territory(locale: string): string {
    const { language, region } = new Intl.Locale(locale).maximize();
    return [language, region].filter(Boolean).join('_');
}
