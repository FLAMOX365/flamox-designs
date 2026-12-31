/**
 * The questions of the product finder. The names are labels of `ProductFinderIntl`; answers are stored by their position.
 *
 * @public
 */
export const finderQuestions = Object.freeze([
    { question: 'roomSize', answers: ['roomSizeSmall', 'roomSizeMedium', 'roomSizeLarge'] },
    { question: 'fuel', answers: ['fuelWood', 'fuelPellets', 'notSure'] },
    { question: 'wish', answers: ['wishBigFire', 'wishLongWarmth', 'wishLittleSpace'] },
    { question: 'building', answers: ['buildingNew', 'buildingOld', 'notSure'] },
] as const);
