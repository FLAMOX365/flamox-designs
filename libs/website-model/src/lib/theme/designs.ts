/**
 * A complete look for the whole website. Switching it never changes content.
 *
 * @public
 */
export interface IDesign {
    readonly id: DesignId;
    readonly name: string;
    readonly description: string;
}

/**
 * The identifier of a design.
 *
 * @public
 */
export type DesignId = 'stage' | 'split' | 'focus' | 'magazine' | 'article' | 'compact' | 'classic';

/**
 * Every available design.
 *
 * @public
 */
export const designs: readonly IDesign[] = Object.freeze([
    { id: 'stage', name: 'Bühne', description: 'Großes Bild über die ganze Breite, die Inhalte liegen darüber.' },
    { id: 'split', name: 'Geteilt', description: 'Links bleibt die Überschrift stehen, rechts laufen die Inhalte.' },
    { id: 'focus', name: 'Fokus', description: 'Alles ruhig in einer schmalen Spalte in der Mitte.' },
    { id: 'magazine', name: 'Magazin', description: 'Sehr große Überschriften und versetzte Bilder wie in einer Zeitschrift.' },
    { id: 'article', name: 'Artikel', description: 'Deine Öfen stehen vorn, mit Suche und Kategorien.' },
    { id: 'compact', name: 'Kompakt', description: 'Schmales Band oben, alles Wichtige sofort als Kacheln.' },
    { id: 'classic', name: 'Klassisch', description: 'Text und Bild nebeneinander, darunter ruhige Farbflächen im Wechsel.' },
]);
