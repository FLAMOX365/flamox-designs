/** Opens and closes long texts and lists. The button names the element in `data-expands`, which has the class `is-short` while it is closed. */

// #region Imports

import { addOptions } from './options.js';
import { PageRefresher } from './PageRefresher.js';

// #endregion

/** What the visitor opened stays open when the page exchanges its content. */
const opened = new Set<string>();

function toggle(button: HTMLElement, isOpen: boolean): HTMLElement | undefined {
    const id = button.dataset['expands'] ?? '';
    const target = document.getElementById(id);
    const label = button.querySelector('[slot="label"]');
    if (!target || !label) return undefined;
    if (isOpen) {
        opened.add(id);
        addOptions(target);
    } else opened.delete(id);
    target.classList.toggle('is-short', !isOpen);
    button.setAttribute('aria-expanded', String(isOpen));
    label.textContent = (isOpen ? button.dataset['less'] : button.dataset['more']) ?? '';
    return target;
}

document.addEventListener('click', ({ target }) => {
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLElement>('[data-expands]');
    if (button) {
        const isOpen = button.getAttribute('aria-expanded') !== 'true';
        const content = toggle(button, isOpen);
        // Without the long content the visitor would suddenly see a completely different part of the page.
        if (!isOpen && content && content.getBoundingClientRect().top < 0)
            content.closest('.block-product-description, .block-product-documents, .filter-list')?.scrollIntoView();
        return;
    }
    // A link to a text leads to the whole text.
    const text = target.closest('a[data-opens]')?.getAttribute('data-opens');
    const closed = text && document.querySelector<HTMLElement>(`[data-expands="${CSS.escape(text)}"][aria-expanded="false"]`);
    if (closed) toggle(closed, true);
});
document.addEventListener(PageRefresher.refreshed, () => {
    for (const button of document.querySelectorAll<HTMLElement>('[data-expands][aria-expanded="false"]'))
        if (opened.has(button.dataset['expands'] ?? '')) toggle(button, true);
});
