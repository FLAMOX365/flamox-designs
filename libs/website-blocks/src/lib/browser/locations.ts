import type { GeoBoxElement } from '@pixel-brewery/mosaik-elements-foundation/components/geo-box';
import { label } from './label.js';
import { PageRefresher } from './PageRefresher.js';

/** Asks this website for the postcode. The position travels in the body, because addresses end up in logs. */
function postcodeOf(url: string): NonNullable<GeoBoxElement['resolver']> {
    return async ({ latitude, longitude }, signal) => {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ latitude, longitude }),
            signal,
        });
        return response.ok ? ((await response.json()) as { readonly postcode: string | null }).postcode : null;
    };
}

/** Lets visitors enter the postcode of the place they are at. The browser asks them first. */
async function connect(): Promise<void> {
    await customElements.whenDefined('mosaik-geobox');
    for (const box of document.querySelectorAll<GeoBoxElement>('mosaik-geobox[data-postcode-url]')) {
        box.resolver = postcodeOf(box.dataset['postcodeUrl'] ?? '');
        box.intl = Object.assign(box.intl, {
            clearLabel: label('location.clear'),
            locateLabel: label('location.use'),
            locatingMessage: label('location.searching'),
            locatedMessage: label('location.found'),
            unavailableMessage: label('location.unavailable'),
            timeoutMessage: label('location.timeout'),
            unresolvedMessage: label('location.noPostcode'),
        });
        box.intl.changes.emit();
    }
}

document.addEventListener(PageRefresher.refreshed, () => void connect());
void connect();
