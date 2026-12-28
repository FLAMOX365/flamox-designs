import type { CarouselElement } from '@pixel-brewery/mosaik-elements-foundation/components/carousel';
import { PageRefresher } from './PageRefresher.js';

/** Mosaik names the parts of a carousel in English until it gets other words. */
async function translate(): Promise<void> {
    await customElements.whenDefined('mosaik-carousel');
    for (const carousel of document.querySelectorAll<CarouselElement>('mosaik-carousel')) {
        carousel.intl = Object.assign(carousel.intl, { carouselRoleDescription: 'Karussell', slideLabel: 'Eintrag' });
        carousel.intl.changes.emit();
    }
}

/** The arrows sit outside of their carousel, next to the heading of the block. */
document.addEventListener('click', ({ target }) => {
    const button = target instanceof Element ? target.closest<HTMLElement>('mosaik-button[data-slide]') : null;
    const carousel = button?.closest('.block')?.querySelector<CarouselElement>('mosaik-carousel');
    if (button?.dataset['slide'] === 'next') carousel?.selectNext();
    else carousel?.selectPrevious();
});
document.addEventListener(PageRefresher.refreshed, () => void translate());
void translate();
