import type { IPage } from '../website/IWebsite.js';

/**
 * A named group of links in the menu or footer.
 *
 * @public
 */
export interface INavigationGroup {
    readonly name: string;
    readonly links: string[];
}

/**
 * Suggests groups when a user turns on submenus or own columns, so that something is visible right away.
 *
 * @public
 */
export function suggestNavigation(pages: readonly IPage[]): INavigationGroup[] {
    const enabled = (ids: readonly string[]) => ids.filter((id) => pages.some((page) => page.id === id && page.enabled));
    const free = pages.filter((page) => page.kind === 'free').map((page) => page.id);
    return [
        { name: 'Entdecken', links: enabled(['products', 'exhibition', 'finder', 'projects']) },
        { name: 'Leistungen', links: enabled(free) },
        { name: 'Über uns', links: enabled(['team', 'sites', 'guide', 'contact']) },
    ].filter((group) => group.links.length);
}
