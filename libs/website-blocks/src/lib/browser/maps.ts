import type { IMapMarker, MapElement } from '@pixel-brewery/mosaik-elements-foundation/components/map';
import { browserText } from './browserText.js';
import { PageRefresher } from './PageRefresher.js';

/** Mosaik names the parts of a map in English until it gets other words. */
async function translate(): Promise<void> {
    await customElements.whenDefined('mosaik-map');
    for (const map of document.querySelectorAll<MapElement>('mosaik-map')) {
        map.intl = Object.assign(map.intl, {
            locationLabel: browserText('Standort'),
            mapLabel: browserText('Karte'),
            zoomInLabel: browserText('Näher heran'),
            zoomOutLabel: browserText('Weiter weg'),
            fitBoundsLabel: browserText('Alles zeigen'),
            locationsLabel: browserText('Standorte'),
            loadingLabel: browserText('Die Karte lädt'),
            errorLabel: browserText('Die Karte lässt sich gerade nicht laden.'),
            retryLabel: browserText('Noch einmal versuchen'),
            emptyLabel: browserText('Keine Standorte'),
            attributionLabel: browserText('Quelle der Karte'),
        });
        map.intl.changes.emit();
    }
}

/** A marker that is named after a page of this website opens it. */
document.addEventListener('mapMarkerSelected', (event) => {
    const { marker } = (event as CustomEvent<{ marker: IMapMarker }>).detail;
    if (marker.id.startsWith('/')) location.assign(marker.id);
});
/** Several sites have to be visible at once. */
document.addEventListener('mapReady', ({ target }) => {
    const map = target as MapElement;
    if (map.markers.length > 1) map.fitBounds();
});
document.addEventListener(PageRefresher.refreshed, () => void translate());
void translate();
