/**
 * Images that a new website starts with. They show no real products and are free to use.
 *
 * @public
 */
export const starterImages = Object.freeze([
    { id: 'starter:evening', name: 'Abend am Kaminofen' },
    { id: 'starter:reading', name: 'Leseabend am Kaminofen' },
    { id: 'starter:day', name: 'Heller Wohnraum' },
    { id: 'starter:loft', name: 'Loft mit Panoramafeuer' },
    { id: 'starter:dark-stone', name: 'Kamin in dunklem Stein' },
    { id: 'starter:country-house', name: 'Kamin im Landhaus' },
    { id: 'starter:new-building', name: 'Neubau am Tag' },
    { id: 'starter:exhibition', name: 'Ausstellung mit Öfen' },
    { id: 'starter:flame', name: 'Feuer ganz nah' },
    { id: 'starter:wood', name: 'Gestapeltes Holz' },
    { id: 'starter:plan', name: 'Grundriss' },
    { id: 'starter:building', name: 'Geschäft am Abend' },
] as const);

/**
 * The identifier of a starter image.
 *
 * @public
 */
export type StarterImageId = (typeof starterImages)[number]['id'];
