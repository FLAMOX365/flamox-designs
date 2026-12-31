import type { StarterTexts } from '../templates/StarterTexts.js';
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
 * @param pages - The pages of the website.
 * @param texts - The starter texts in the language of the website.
 *
 * @public
 */
export function suggestNavigation(pages: readonly IPage[], texts: StarterTexts = {}): INavigationGroup[] {
    const enabled = (ids: readonly string[]) => ids.filter((id) => pages.some((page) => page.id === id && page.enabled));
    const free = pages.filter((page) => page.kind === 'free').map((page) => page.id);
    return [
        { name: 'Discover', links: enabled(['products', 'exhibition', 'finder', 'projects']) },
        { name: 'Services', links: enabled(free) },
        { name: 'About us', links: enabled(['team', 'sites', 'guide', 'contact']) },
    ]
        .filter((group) => group.links.length)
        .map(({ name, links }) => ({ name: texts[name] ?? name, links }));
}
