// #region Imports

import { maximumComparedProducts, visitParameters } from '@flamox365/website-model';
import type { CheckboxElement } from '@pixel-brewery/mosaik-elements-foundation/components/check-box';
import { browserText } from './browserText.js';
import { PageRefresher } from './PageRefresher.js';

// #endregion

type ListName = 'wishlist' | 'comparison';

const limits: Readonly<Record<ListName, number>> = { wishlist: 60, comparison: maximumComparedProducts };

/**
 * Keeps the wish list and the comparison of a visitor. They stay in the browser and never reach a server on their own.
 *
 * @remarks Buttons and check boxes with `data-list` and `data-product` fill the lists, `data-list-count` shows the number of entries and a page with `data-shows-lists` follows every change.
 */
class VisitorLists {
    // #region Fields

    private _loading = Promise.resolve();

    // #endregion

    // #region Methods

    public start(): void {
        document.addEventListener('click', ({ target }) => {
            const button = target instanceof Element ? target.closest<HTMLElement>('mosaik-button[data-list]') : null;
            if (button) this.toggle(button);
        });
        for (const type of ['checked', 'unchecked']) {
            document.addEventListener(type, ({ target }) => {
                // A check box also reports the changes that `update` makes, so only a difference counts.
                if (target instanceof HTMLElement && target.matches('mosaik-checkbox[data-list]') && this.has(target) !== (type === 'checked'))
                    this.toggle(target);
            });
        }
        window.addEventListener('storage', () => this.update());
        document.addEventListener(PageRefresher.refreshed, () => this.update());
        this.update();
        // Loading the lists stops the jump to one of them, so it follows afterwards.
        void this._loading.then(() => document.querySelector('[data-shows-lists]:target')?.scrollIntoView({ behavior: 'instant' }));
    }

    private entries(name: ListName): readonly string[] {
        try {
            const value: unknown = JSON.parse(localStorage.getItem(`website-${name}`) ?? '[]');
            return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string').slice(0, limits[name]) : [];
        } catch {
            return [];
        }
    }

    /** The chosen configurations of remembered products as parts of an address. */
    private selections(): Readonly<Record<string, string>> {
        try {
            const value: unknown = JSON.parse(localStorage.getItem('website-selections') ?? '{}');
            return value && typeof value === 'object' ? (value as Record<string, string>) : {};
        } catch {
            return {};
        }
    }

    private has({ dataset }: HTMLElement): boolean {
        return this.entries(dataset['list'] as ListName).includes(dataset['product'] ?? '');
    }

    /** Adds or removes a product. A full list stays unchanged. */
    private toggle({ dataset }: HTMLElement): void {
        const name = dataset['list'] as ListName;
        const selection = dataset['selection'];
        const product = dataset['product'] ?? '';
        const entries = this.entries(name);
        const next = entries.includes(product) ? entries.filter((entry) => entry !== product) : [...entries, product].slice(0, limits[name]);
        try {
            localStorage.setItem(`website-${name}`, JSON.stringify(next));
            if (selection !== undefined) localStorage.setItem('website-selections', JSON.stringify({ ...this.selections(), [product]: selection }));
        } catch {
            return;
        }
        this.update();
    }

    private update(): void {
        for (const button of document.querySelectorAll<HTMLElement>('mosaik-button[data-list="wishlist"]')) this.updateButton(button);
        for (const checkbox of document.querySelectorAll<CheckboxElement>('mosaik-checkbox[data-list]')) this.updateCheckbox(checkbox);
        for (const link of document.querySelectorAll<HTMLElement>('[data-list-count]')) this.updateCount(link);
        for (const link of document.querySelectorAll<HTMLElement>('.comparison-link')) this.updateComparisonLink(link);
        for (const card of document.querySelectorAll<HTMLElement>('[data-remembered]')) this.updateLinks(card);
        if (document.querySelector('[data-shows-lists]')) this.updatePage();
    }

    private updateButton(button: HTMLElement): void {
        const active = this.has(button);
        const text = button.querySelector('[slot="label"]');
        button.setAttribute('aria-pressed', String(active));
        if (text) text.textContent = browserText(active ? 'Gemerkt' : 'Merken');
        else {
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-label', browserText(active ? '{0} nicht mehr merken' : '{0} merken', button.dataset['name'] ?? ''));
        }
    }

    private updateCheckbox(checkbox: CheckboxElement): void {
        const compared = this.has(checkbox);
        checkbox.toggleAttribute('is-checked', compared);
        checkbox.toggleAttribute('disabled', !compared && this.entries('comparison').length >= limits.comparison);
    }

    /** Leads from the wish list back to the remembered configuration. */
    private updateLinks(card: HTMLElement): void {
        const selection = this.selections()[card.dataset['remembered'] ?? ''];
        if (typeof selection !== 'string' || !selection) return;
        for (const link of card.querySelectorAll<HTMLAnchorElement>('a[href]')) {
            const url = new URL(link.href);
            for (const [name, value] of new URLSearchParams(selection)) url.searchParams.set(name, value);
            link.href = url.href;
        }
    }

    private updateCount(link: HTMLElement): void {
        const { length } = this.entries('wishlist');
        link.querySelector('b')?.remove();
        link.setAttribute('aria-label', length ? browserText('Merkliste, Einträge: {0}', length) : browserText('Merkliste'));
        if (length) link.append(Object.assign(document.createElement('b'), { slot: 'overlay', textContent: String(length) }));
    }

    /** The comparison is on another page, so the way there appears with the first product. */
    private updateComparisonLink(link: HTMLElement): void {
        const { length } = this.entries('comparison');
        const text = link.querySelector('[slot="label"]');
        link.hidden = length === 0;
        if (text) text.textContent = browserText('Vergleich ansehen ({0})', length);
    }

    /** The server renders the lists, so they load again with the current entries. */
    private updatePage(): void {
        const url = new URL(location.href);
        for (const name of ['wishlist', 'comparison'] as const) {
            const value = this.entries(name).join();
            if (value) url.searchParams.set(visitParameters[name], value);
            else url.searchParams.delete(visitParameters[name]);
        }
        const isCurrent = [...url.searchParams].sort().join('&') === [...new URL(location.href).searchParams].sort().join('&');
        if (!isCurrent) this._loading = PageRefresher.shared.load(url, '[data-shows-lists]');
    }

    // #endregion
}

new VisitorLists().start();
