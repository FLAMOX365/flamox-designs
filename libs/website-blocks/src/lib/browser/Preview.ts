// #region Imports

import { parsePreviewMessage, type PreviewMessage } from '@flamox365/website-model';
import { PageRefresher } from './PageRefresher.js';

// #endregion

/**
 * Connects the embedded website with the designer.
 *
 * @remarks Messages count only when they come from the surrounding window and from the expected origin.
 */
class Preview {
    // #region Fields

    private readonly _parentOrigin: string;
    private _selectedBlockId: string | null = null;

    // #endregion

    // #region Ctor

    constructor(parentOrigin: string) {
        this._parentOrigin = parentOrigin;
    }

    // #endregion

    // #region Methods

    public start(): void {
        window.addEventListener('message', (event) => this.receive(event));
        document.addEventListener('click', (event) => this.select(event.target), { capture: true });
        document.addEventListener('mouseover', (event) => this.hover(event.target));
        document.documentElement.addEventListener('mouseleave', () => this.hover(null));
        document.addEventListener(PageRefresher.refreshed, () => this.ready());
        this.ready();
    }

    private ready(): void {
        this.mark(this._selectedBlockId, false);
        this.send({ type: 'website-preview:ready' });
    }

    private receive(event: MessageEvent<unknown>): void {
        if (event.source !== window.parent || event.origin !== this._parentOrigin) return;
        const message = parsePreviewMessage(event.data);
        if (message?.type === 'website-preview:mark') this.mark(message.blockId, message.scroll);
        if (message?.type === 'website-preview:load') {
            const url = new URL(message.url, location.href);
            if (url.origin === location.origin) void PageRefresher.shared.load(url);
        }
    }

    private send(message: PreviewMessage): void {
        window.parent.postMessage(message, this._parentOrigin);
    }

    private select(target: EventTarget | null): void {
        const block = this.block(target);
        if (block?.dataset['block']) this.send({ type: 'website-preview:select', blockId: block.dataset['block'] });
    }

    private hover(target: EventTarget | null): void {
        const block = this.block(target);
        for (const element of document.querySelectorAll('.is-hovered')) if (element !== block) element.classList.remove('is-hovered');
        block?.classList.add('is-hovered');
    }

    private mark(blockId: string | null, scroll: boolean): void {
        this._selectedBlockId = blockId;
        const blocks = [...document.querySelectorAll<HTMLElement>('[data-block]')];
        for (const block of blocks) block.classList.toggle('is-selected', block.dataset['block'] === blockId);
        if (scroll) blocks.find((block) => block.dataset['block'] === blockId)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    private block(target: EventTarget | null): HTMLElement | null {
        return target instanceof Element ? target.closest<HTMLElement>('[data-block]') : null;
    }

    // #endregion
}

const parentOrigin = document.body.dataset['previewOrigin'];
if (window.parent !== window && parentOrigin) new Preview(parentOrigin).start();
