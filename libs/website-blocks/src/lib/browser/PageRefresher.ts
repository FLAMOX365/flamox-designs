// #region Imports

import { ThemeService } from '@pixel-brewery/mosaik-elements-foundation/components/theming';
import { attachServerShadowRoots, getServerTheme } from '@pixel-brewery/mosaik-elements-foundation/ssr/browser';

// #endregion

/** A Mosaik control that visitors type into. */
type TextControl = HTMLElement & { value: string | null; readonly updateComplete: Promise<boolean> };

/**
 * Exchanges the content of the page without a visible reload. Scroll position, focus and open sections stay.
 *
 * @remarks `data-exchange` marks a part whose content depends on the address and names the parameters it depends on.
 * Links to the same page inside of the part, and the form around or inside of it, exchange only this part. With `data-steps`
 * the back button returns to the content before. Without a parameter the whole page is exchanged. A link with a `target`
 * always loads its address. Without scripts all links and forms do.
 */
export class PageRefresher {
    // #region Fields

    public static readonly shared = new PageRefresher();
    /** The event after an exchange. It comes from the exchanged part, or from the document after an exchange of the whole page. */
    public static readonly refreshed = 'website:refreshed';
    private readonly _startedScripts = new Set<string>();
    private _request: AbortController | undefined;

    // #endregion

    // #region Methods

    /** Takes over links and forms of the marked parts. */
    public start(): void {
        // The window comes last, so a script of a block or an incomplete form has already stopped the event.
        window.addEventListener('click', (event) => this.follow(event));
        window.addEventListener('submit', (event) => this.submit(event));
        window.addEventListener('popstate', ({ state }: PopStateEvent) => {
            const parts = (state as { readonly parts?: string } | null)?.parts;
            if (parts) void this.load(new URL(location.href), parts);
        });
    }

    /**
     * Loads an address of this website and shows it. A newer call replaces an unfinished one.
     *
     * @param url - The address.
     * @param parts - Selects what is exchanged. Everything else stays untouched.
     * @param link - The link that the visitor chose. It keeps its place and the focus.
     * @param isStep - Adds the address to the history instead of replacing the current one.
     * @throws A RangeError for an address of another origin.
     */
    public async load(url: URL, parts = 'body', link?: Element, isStep = false): Promise<void> {
        if (url.origin !== location.origin) throw new RangeError('Only pages of this website can be loaded.');
        this._request?.abort();
        const request = (this._request = new AbortController());
        try {
            const response = await fetch(url, { signal: request.signal, headers: { accept: 'text/html' } });
            const next = await this.read(response);
            if (!response.ok || !next.querySelector('main') || !next.querySelector(parts)) throw new Error('The page is not available.');
            await this.loadStyleSheets(next);
            if (request.signal.aborted) return;
            if (isStep) {
                history.replaceState({ parts }, '');
                history.pushState({ parts }, '', url);
            } else history.replaceState(history.state, '', url);
            await this.exchange(next, parts, link);
        } catch {
            if (request.signal.aborted) return;
            if (url.href === location.href) location.reload();
            else location.assign(url);
        }
    }

    /** Opens a link of a marked part, unless it has a target, leads to another page or the visitor wants it in another tab. */
    private follow(event: MouseEvent): void {
        const { target, defaultPrevented, button, metaKey, ctrlKey, shiftKey, altKey } = event;
        const link = target instanceof Element ? target.closest('a[href], mosaik-button[href]') : null;
        const part = link?.closest<HTMLElement>('[data-exchange]');
        if (!link || !part || link.hasAttribute('target') || defaultPrevented || button || metaKey || ctrlKey || shiftKey || altKey) return;
        const url = new URL(link.getAttribute('href') ?? '', location.href);
        const path = ({ origin, pathname }: URL | Location) => origin + pathname.replace(/\/$/u, '');
        if (path(url) !== path(location)) return;
        event.preventDefault();
        void this.load(this.complete(url, part), this.selector(part), link, part.hasAttribute('data-steps'));
    }

    private submit(event: SubmitEvent): void {
        const form = event.target;
        if (!(form instanceof HTMLFormElement) || event.defaultPrevented) return;
        const part = form.closest<HTMLElement>('[data-exchange]') ?? form.querySelector<HTMLElement>('[data-exchange]');
        if (!part) return;
        event.preventDefault();
        const values = [...new FormData(form)].filter((entry): entry is [string, string] => typeof entry[1] === 'string');
        if (form.method === 'post') {
            void this.send(form, this.selector(part), new URLSearchParams(values));
            return;
        }
        const url = new URL(form.action);
        for (const [name, value] of values) url.searchParams.append(name, value);
        void this.load(this.complete(url, part), this.selector(part));
    }

    /** Sends a form and shows the page that the host leads back to. The browser takes over when the host refuses the form. */
    private async send(form: HTMLFormElement, parts: string, body: URLSearchParams): Promise<void> {
        form.inert = true;
        const response = await fetch(form.action, { method: 'POST', body, headers: { accept: 'text/html' } }).catch(() => undefined);
        const next = response?.ok ? await this.read(response).catch(() => undefined) : undefined;
        form.inert = false;
        // A redirect means that the host already has the form, so it must not be sent again.
        if (!response?.ok && !response?.redirected) form.submit();
        else if (!next?.querySelector(parts)) location.assign(response.url);
        else {
            history.replaceState(history.state, '', response.url);
            await this.exchange(next, parts, form);
        }
    }

    private async read(response: Response): Promise<Document> {
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        // A parsed document has no scripts, so the rules for browsers without scripts would apply here.
        for (const element of page.querySelectorAll('noscript')) element.remove();
        return page;
    }

    private selector({ dataset }: HTMLElement): string {
        return dataset['exchange'] ? `[data-exchange="${dataset['exchange']}"]` : 'body';
    }

    /** Other parts of the page keep their parameters. */
    private complete(url: URL, { dataset }: HTMLElement): URL {
        if (!dataset['exchange']) return url;
        const known = new Set([...dataset['exchange'].split(' '), ...url.searchParams.keys()]);
        for (const [name, value] of new URLSearchParams(location.search)) if (!known.has(name)) url.searchParams.append(name, value);
        return url;
    }

    private async exchange(next: Document, parts: string, chosen?: Element): Promise<void> {
        const isPage = parts === 'body';
        const current = [...document.querySelectorAll<HTMLElement>(parts)];
        const origin = chosen ?? document.activeElement;
        const originPart = current.find((part) => part.contains(origin));
        const originTop = origin?.closest('main') ? origin.getBoundingClientRect().top : -1;
        const key = origin instanceof HTMLElement ? this.key(origin, isPage) : undefined;
        const search = origin?.localName === 'mosaik-searchbox' ? (origin as TextControl) : undefined;
        const typed = search?.value;
        const selection = search?.shadowRoot?.querySelector('input')?.selectionStart ?? null;
        const open = [...document.querySelectorAll<HTMLDetailsElement>('details[id][open]')].map((details) => details.id);
        const pageOf = (source: Document) => source.querySelector('main')?.className;
        // The position belongs to the page before, so another page starts at its top.
        const { scrollX, scrollY } = isPage && pageOf(next) !== pageOf(document) ? { scrollX: 0, scrollY: 0 } : window;

        for (const script of this.scripts(document)) this._startedScripts.add(this.scriptKey(script));
        const scripts = this.scripts(next);
        // A parsed document keeps the server picture of the elements as templates.
        attachServerShadowRoots(next);
        if (isPage) this.exchangeHead(next);
        const content = [...next.querySelectorAll(parts)].map((part) => [...part.childNodes]);
        for (const [index, part] of current.entries()) part.replaceChildren(...(content[index] ?? []).map((node) => document.adoptNode(node)));

        for (const id of open) document.getElementById(id)?.setAttribute('open', '');
        const target = key ? originPart?.querySelector<HTMLElement>(key) : undefined;
        this.startScripts(scripts);
        if (target && search) {
            const control = target as TextControl;
            control.value = typed ?? '';
            await control.updateComplete;
            control.shadowRoot?.querySelector('input')?.setSelectionRange(selection, selection);
        }
        // The position comes after the focus, because some controls scroll to themselves.
        target?.focus({ preventScroll: true });
        this.scrollTo(scrollX, scrollY);
        // New content above must not push away what the visitor just used.
        const moved = target && originTop >= 0 && originTop < window.innerHeight ? target.getBoundingClientRect().top - originTop : 0;
        if (Math.abs(moved) >= 1) this.scrollTo(scrollX, scrollY + moved);
        if (!target && originPart && !isPage) {
            this.continueIn(originPart);
            // The page stays, unless the answer to a form or a shorter part would be out of sight.
            const isGone = chosen instanceof HTMLFormElement || (chosen && originTop > originPart.getBoundingClientRect().bottom);
            if (isGone) document.activeElement?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
        for (const part of isPage ? [document] : current) part.dispatchEvent(new Event(PageRefresher.refreshed, { bubbles: true }));
    }

    private exchangeHead(next: Document): void {
        document.title = next.title;
        for (const name of ['meta[name="description"]', 'meta[property="og:image"]', 'meta[name="website-suggestion"]']) {
            const current = document.querySelector(name);
            const wanted = next.querySelector(name);
            if (wanted && current) current.replaceWith(document.adoptNode(wanted));
            else if (wanted) document.head.append(document.adoptNode(wanted));
            else current?.remove();
        }
        for (const name of ['theme-mode', 'data-appearance']) document.documentElement.setAttribute(name, next.documentElement.getAttribute(name) ?? 'light');
        const theme = next.querySelector('#website-theme');
        if (theme) document.querySelector('#website-theme')?.replaceWith(document.adoptNode(theme));
        const mosaikTheme = getServerTheme(next);
        if (mosaikTheme) ThemeService.instance.applyTheme(mosaikTheme);
        document.body.className = next.body.className;
    }

    /** Stays at the position. A page that got too short for it keeps the missing height until the next exchange. */
    private scrollTo(left: number, top: number): void {
        const main = document.querySelector('main');
        if (main) {
            main.style.minHeight = '';
            const missing = top + window.innerHeight - document.body.offsetHeight;
            if (top > 0 && missing > 0) main.style.minHeight = `${main.offsetHeight + missing}px`;
        }
        window.scrollTo({ left, top, behavior: 'instant' });
    }

    /** What had the focus is gone, so the visitor continues at the new content. */
    private continueIn(part: HTMLElement): void {
        const first = part.querySelector<HTMLElement>('h3, [aria-current], thead a, mosaik-form-field > *');
        if (first?.localName === 'h3') first.tabIndex = -1;
        first?.focus({ preventScroll: true });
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

    private key(element: HTMLElement, isPage: boolean): string | undefined {
        if (element.id) return `#${CSS.escape(element.id)}`;
        const href = element.getAttribute('href');
        // Menus contain the same addresses, so a link is found again only inside of its part.
        if (href && !isPage) return `[href="${CSS.escape(href)}"]`;
        const name = element.closest('mosaik-form-field')?.getAttribute('name');
        if (!name) return undefined;
        const value = ['mosaik-checkbox', 'mosaik-radio'].includes(element.localName) ? `[value="${CSS.escape(element.getAttribute('value') ?? '')}"]` : '';
        return `mosaik-form-field[name="${CSS.escape(name)}"] ${element.localName}${value}`;
    }

    // #endregion
}

PageRefresher.shared.start();
