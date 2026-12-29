// #region Imports

import { ThemeService } from '@pixel-brewery/mosaik-elements-foundation/components/theming';
import { attachServerShadowRoots, getServerTheme } from '@pixel-brewery/mosaik-elements-foundation/ssr/browser';

// #endregion

/** A Mosaik control that visitors type into. */
type TextControl = HTMLElement & { value: string | null; readonly updateComplete: Promise<boolean> };

/** Exchanges the content of the page without a visible reload. Scroll position, focus and open sections stay. */
export class PageRefresher {
    // #region Fields

    public static readonly shared = new PageRefresher();
    /** The event of the document after an exchange. */
    public static readonly refreshed = 'website:refreshed';
    private readonly _startedScripts = new Set<string>();
    private _request: AbortController | undefined;

    // #endregion

    // #region Methods

    /**
     * Loads an address of this website and shows it. A newer call replaces an unfinished one.
     *
     * @throws A RangeError for an address of another origin.
     */
    public async load(url: URL): Promise<void> {
        if (url.origin !== location.origin) throw new RangeError('Only pages of this website can be loaded.');
        this._request?.abort();
        const request = (this._request = new AbortController());
        try {
            const response = await fetch(url, { signal: request.signal, headers: { accept: 'text/html' } });
            const next = new DOMParser().parseFromString(await response.text(), 'text/html');
            if (!response.ok || !next.querySelector('main')) throw new Error('The page is not available.');
            await this.loadStyleSheets(next);
            if (request.signal.aborted) return;
            history.replaceState(history.state, '', url);
            await this.exchange(next);
        } catch {
            if (!request.signal.aborted) location.assign(url);
        }
    }

    private async exchange(next: Document): Promise<void> {
        const focused = document.activeElement;
        const focusKey = focused instanceof HTMLElement ? this.key(focused) : undefined;
        const search = focused?.localName === 'mosaik-searchbox' ? (focused as TextControl) : undefined;
        const typed = search?.value;
        const selection = search?.shadowRoot?.querySelector('input')?.selectionStart ?? null;
        const open = [...document.querySelectorAll<HTMLDetailsElement>('details[id][open]')].map((details) => details.id);
        const { scrollX, scrollY } = window;

        for (const script of this.scripts(document)) this._startedScripts.add(this.scriptKey(script));
        const scripts = this.scripts(next);
        // A parsed document keeps the server picture of the elements as templates.
        attachServerShadowRoots(next);
        document.title = next.title;
        for (const name of ['theme-mode', 'data-appearance']) document.documentElement.setAttribute(name, next.documentElement.getAttribute(name) ?? 'light');
        const theme = next.querySelector('#website-theme');
        if (theme) document.querySelector('#website-theme')?.replaceWith(document.adoptNode(theme));
        const mosaikTheme = getServerTheme(next);
        if (mosaikTheme) ThemeService.instance.applyTheme(mosaikTheme);
        document.body.className = next.body.className;
        document.body.replaceChildren(...[...next.body.childNodes].map((node) => document.adoptNode(node)));

        for (const id of open) document.getElementById(id)?.setAttribute('open', '');
        window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
        const target = focusKey ? document.querySelector<HTMLElement>(focusKey) : null;
        this.startScripts(scripts);
        if (target && search) {
            const control = target as TextControl;
            control.value = typed ?? '';
            await control.updateComplete;
            control.shadowRoot?.querySelector('input')?.setSelectionRange(selection, selection);
        }
        target?.focus({ preventScroll: true });
        document.dispatchEvent(new Event(PageRefresher.refreshed));
    }

    /** Waits for new style sheets first, so the page never appears without its design. */
    private async loadStyleSheets(next: Document): Promise<void> {
        const links = (source: Document) => [...source.querySelectorAll<HTMLLinkElement>('head link[rel="stylesheet"]')];
        const current = links(document);
        const wanted = links(next).map((link) => link.getAttribute('href'));
        if (current.map((link) => link.getAttribute('href')).join('\n') === wanted.join('\n')) return;
        const anchor = document.querySelector('#website-theme');
        const added = wanted.map((href) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href ?? '';
            const loaded = new Promise<void>((resolve) => {
                link.onload = () => resolve();
                link.onerror = () => resolve();
            });
            anchor?.before(link);
            return loaded;
        });
        await Promise.all(added);
        for (const link of current) link.remove();
    }

    /** The next page can need scripts that this page did not have. A script that already ran does not run again. */
    private startScripts(scripts: readonly HTMLScriptElement[]): void {
        for (const script of scripts) {
            const key = this.scriptKey(script);
            if (this._startedScripts.has(key)) continue;
            this._startedScripts.add(key);
            const copy = Object.assign(document.createElement('script'), { type: 'module', textContent: script.textContent });
            if (script.src) copy.src = script.src;
            document.head.append(copy);
        }
    }

    private scripts(source: Document): HTMLScriptElement[] {
        return [...source.querySelectorAll<HTMLScriptElement>('script[type="module"]')];
    }

    /** Astro puts short scripts into the page itself. */
    private scriptKey(script: HTMLScriptElement): string {
        return script.src || script.textContent;
    }

    private key(element: HTMLElement): string | undefined {
        if (element.id) return `#${CSS.escape(element.id)}`;
        const name = element.closest('mosaik-form-field')?.getAttribute('name');
        if (!name) return undefined;
        const value = ['mosaik-checkbox', 'mosaik-radio'].includes(element.localName) ? `[value="${CSS.escape(element.getAttribute('value') ?? '')}"]` : '';
        return `mosaik-form-field[name="${CSS.escape(name)}"] ${element.localName}${value}`;
    }

    // #endregion
}
