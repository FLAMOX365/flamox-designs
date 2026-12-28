/**
 * The questions of the product finder. Answers are stored by their position.
 *
 * @public
 */
export const finderQuestions = Object.freeze([
    { question: 'Wie groß ist der Raum?', answers: ['Bis 40 m²', '40 bis 80 m²', 'Über 80 m²'] },
    { question: 'Womit möchtest du heizen?', answers: ['Holz', 'Pellets', 'Weiß ich noch nicht'] },
    { question: 'Was ist dir am wichtigsten?', answers: ['Großes Feuer', 'Lange Wärme', 'Wenig Platz'] },
    { question: 'Wo steht der Ofen?', answers: ['Neubau', 'Altbau', 'Weiß ich noch nicht'] },
] as const);
