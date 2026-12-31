// #region Imports

import { pageDefinitions, type INavigationGroup } from '@flamox365/website-model';
import type { WebsiteContext } from './WebsiteContext.js';

// #endregion

/** A link with its text. */
export interface INavigationLink {
    readonly label: string;
    readonly href: string;
    readonly current: boolean;
}

/** A named group of links that is not empty. */
export interface INavigationSection {
    readonly name: string;
    readonly links: readonly INavigationLink[];
}

/** Builds menus and paths. Links to disabled pages disappear on their own. */
export class WebsiteNavigation {
    // #region Fields

    private readonly _context: WebsiteContext;
    private readonly _names: ReadonlyMap<string, string>;

    // #endregion

    // #region Ctor

    constructor(context: WebsiteContext) {
        this._context = context;
        const { categories, intl, routes, sites } = context;
        const contacts = { booking: intl.contactWays.makeAppointment, phone: intl.messages.call, email: intl.messages.writeEmail };
        this._names = new Map(routes.targets(categories, sites, contacts).map(({ value, label }) => [value, label]));
    }

    // #endregion

    // #region Properties

    /** The pages of the main menu. */
    public get menu(): readonly INavigationLink[] {
        return this.links(this._context.website.pages.filter((page) => page.inMenu).map((page) => page.id));
    }

    /** The path to the current page. The last entry is the page itself. */
    public get path(): readonly { readonly label: string; readonly href?: string }[] {
        const { page, heading } = this._context;
        const parent = pageDefinitions.find((definition) => definition.id === page.id)?.parent;
        return [...this.links(parent ? ['home', parent] : ['home']), { label: heading }];
    }

    // #endregion

    // #region Methods

    /** Resolves destinations and leaves out everything that does not exist or is turned off. */
    public links(targets: readonly string[]): readonly INavigationLink[] {
        return targets.flatMap((target) => {
            const label = this._names.get(target);
            const href = this._context.href(target);
            return label && href ? [{ label, href, current: target === this._context.page.id }] : [];
        });
    }

    /** Resolves groups and leaves out empty ones. */
    public groups(groups: readonly INavigationGroup[]): readonly INavigationSection[] {
        return groups.map(({ name, links }) => ({ name, links: this.links(links) })).filter((group) => group.links.length > 0);
    }

    // #endregion
}
