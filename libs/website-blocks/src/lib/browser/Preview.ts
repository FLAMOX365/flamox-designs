// #region Imports

import { parsePreviewMessage, type PreviewMessage } from '@flamox365/website-model';
import { PageRefresher } from './PageRefresher.js';

// #endregion

/**
 * Frame with the name of a section. It lies above the page, because pictures and coloured areas inside a section would
 * cover a frame that belongs to the section itself.
 */
class SectionFrame {
    // #region Fields

    private readonly _element = document.createElement('div');
    private _section: HTMLElement | null = null;

    // #endregion

    // #region Ctor

    constructor(name: 'selected' | 'hovered') {
        this._element.className = `section-frame is-${name}`;
        this._element.ariaHidden = 'true';
    }

    // #endregion

    // #region Properties

    public get section(): HTMLElement | null {
        return this._section;
    }

    // #endregion

    // #region Methods

    public show(section: HTMLElement | null, name = ''): void {
        this._section = section;
        this._element.dataset['name'] = name;
        this.place();
    }

    /** Follows the section after the page moved or changed its size. */
    public place(): void {
        const box = this._section?.isConnected ? this._section.getBoundingClientRect() : undefined;
        if (!box?.width || !box.height) {
            this._element.remove();
            return;
        }
        if (!this._element.isConnected) document.body.append(this._element);
        const { style } = this._element;
        style.width = `${box.width}px`;
        style.height = `${box.height}px`;
        style.translate = `${box.left + window.scrollX}px ${box.top + window.scrollY}px`;
    }

    // #endregion
}

/**
 * Connects the embedded website with the designer.
 *
 * @remarks Messages count only when they come from the surrounding window and from the expected origin.
 */
class Preview {
    // #region Fields

    private readonly _parentOrigin: string;
    private readonly _selected = new SectionFrame('selected');
    private readonly _hovered = new SectionFrame('hovered');
    private _selectedBlockId: string | null = null;
    /** The page with the block to show is still on its way. */
    private _isAwaited = false;
    private _names: Readonly<Record<string, string>> = {};

    // #endregion

    // #region Ctor

    constructor(parentOrigin: string) {
        this._parentOrigin = parentOrigin;
    }

    // #endregion

    // #region Methods

    public start(): void {
        window.addEventListener('message', (event) => this.receive(event));
        document.addEventListener('click', (event) => this.click(event), { capture: true });
        document.addEventListener('auxclick', (event) => this.keepInside(event), { capture: true });
        document.addEventListener('mouseover', (event) => this.hover(event.target));
        document.documentElement.addEventListener('mouseleave', () => this.hover(null));
        const place = () => this.place();
        window.addEventListener('scroll', place, { passive: true });
        // Pictures and fonts that load later move the sections below them.
        new ResizeObserver(place).observe(document.body);
        document.addEventListener(PageRefresher.refreshed, () => this.ready());
        this.ready();
    }

    private ready(): void {
        this.mark(this._selectedBlockId, this._isAwaited, 'instant');
        this.send({ type: 'website-preview:ready' });
        const read = (name: string) => document.querySelector<HTMLMetaElement>(`meta[${name}]`)?.content;
        const image = read('property="og:image"');
        const suggestion = JSON.parse(read('name="website-suggestion"') ?? '{}') as { title?: string; description?: string; image?: string };
        this.send({
            type: 'website-preview:search',
            title: document.title,
            description: read('name="description"') ?? '',
            image: image === undefined ? undefined : this.addressOf(image),
            suggestion: {
                title: suggestion.title ?? '',
                description: suggestion.description ?? '',
                image: suggestion.image === undefined ? undefined : this.addressOf(suggestion.image),
            },
        });
    }

    /** The published address of a picture always uses https, the preview may run without it. */
    private addressOf(picture: string): string {
        const url = new URL(picture, location.href);
        return url.host === location.host ? `${location.origin}${url.pathname}${url.search}` : url.href;
    }

    private receive(event: MessageEvent<unknown>): void {
        if (event.source !== window.parent || event.origin !== this._parentOrigin) return;
        const message = parsePreviewMessage(event.data);
        if (message?.type === 'website-preview:mark') this.mark(message.blockId, message.scroll);
        if (message?.type === 'website-preview:names') {
            this._names = message.names;
            this.mark(this._selectedBlockId, false);
        }
        if (message?.type === 'website-preview:load') {
            const url = new URL(message.url, location.href);
            if (url.origin === location.origin) void PageRefresher.shared.load(url);
        }
    }

    private send(message: PreviewMessage): void {
        window.parent.postMessage(message, this._parentOrigin);
    }

    private click(event: MouseEvent): void {
        this.keepInside(event);
        this.select(event.target);
    }

    /**
     * The designer shows only this website, so a link to another one, to a phone or to a mailbox does nothing here.
     * Buttons carry their link inside, which only the path of the event shows.
     */
    private keepInside(event: MouseEvent): void {
        const link = event.composedPath().find((element) => element instanceof Element && element.hasAttribute('href'));
        if (!(link instanceof Element)) return;
        if (new URL(link.getAttribute('href') ?? '', document.baseURI).origin === location.origin) return;
        event.preventDefault();
        event.stopPropagation();
    }

    private select(target: EventTarget | null): void {
        const block = this.block(target);
        if (block?.dataset['block']) this.send({ type: 'website-preview:select', blockId: block.dataset['block'] });
    }

    private hover(target: EventTarget | null): void {
        const block = this.block(target);
        const shown = block === this._selected.section ? null : block;
        if (shown !== this._hovered.section) this._hovered.show(shown, this.nameOf(shown));
    }

    private mark(blockId: string | null, scroll: boolean, behavior: ScrollBehavior = 'smooth'): void {
        this._selectedBlockId = blockId;
        const block = [...document.querySelectorAll<HTMLElement>('[data-block]')].find(({ dataset }) => dataset['block'] === blockId) ?? null;
        this._hovered.show(null);
        this._selected.show(block, this.nameOf(block));
        this._isAwaited = blockId !== null && !block && (scroll || this._isAwaited);
        if (scroll && block) this.reveal(block, behavior);
    }

    /** A section that does not fit into the window starts at its top. */
    private reveal(block: HTMLElement, behavior: ScrollBehavior): void {
        const isTall = block.offsetHeight > window.innerHeight;
        block.scrollIntoView({ block: isTall ? 'start' : 'nearest', behavior });
    }

    private place(): void {
        this._selected.place();
        this._hovered.place();
    }

    private nameOf(block: HTMLElement | null): string | undefined {
        return this._names[block?.dataset['type'] ?? ''] ?? block?.dataset['name'];
    }

    private block(target: EventTarget | null): HTMLElement | null {
        return target instanceof Element ? target.closest<HTMLElement>('[data-block]') : null;
    }

    // #endregion
}

const parentOrigin = document.body.dataset['previewOrigin'];
if (window.parent !== window && parentOrigin) new Preview(parentOrigin).start();
