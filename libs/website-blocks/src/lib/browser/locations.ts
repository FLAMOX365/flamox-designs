import type { GeoBoxElement } from '@pixel-brewery/mosaik-elements-foundation/components/geo-box';
import { browserText } from './browserText.js';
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
            clearLabel: browserText('Eingabe löschen'),
            locateLabel: browserText('Meinen Standort verwenden'),
            locatingMessage: browserText('Wir suchen deinen Standort …'),
            locatedMessage: browserText('Deine Postleitzahl ist eingetragen'),
            unavailableMessage: browserText('Dein Standort ist gerade nicht verfügbar. Tipp deine Postleitzahl einfach ein.'),
            timeoutMessage: browserText('Das hat zu lange gedauert. Versuch es noch einmal oder tipp deine Postleitzahl ein.'),
            unresolvedMessage: browserText('Zu deinem Standort kennen wir keine Postleitzahl. Tipp sie einfach ein.'),
        });
        box.intl.changes.emit();
    }
}

document.addEventListener(PageRefresher.refreshed, () => void connect());
void connect();
