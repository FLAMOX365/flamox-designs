// #region Imports

import type { IEmailRenderInput } from '@flamox365/email-blocks';

// #endregion

/** An invented email of the invented company of the showcase. */
export const emailExample: Omit<IEmailRenderInput, 'settings' | 'portalUrl'> = {
    brandColor: null,
    senderName: 'Ofenhaus Müller',
    hasLogo: false,
    locale: 'de-DE',
    subject: 'Dein Termin im Studio',
    preheader: '',
    blocks: [
        { kind: 'HEADING', text: 'Dein Termin im Studio steht' },
        { kind: 'PARAGRAPH', text: 'Wir freuen uns auf dich. Bring gern ein Foto von dem Platz mit, an dem der Ofen stehen soll.' },
        {
            kind: 'FACTS',
            facts: [
                { label: 'Tag', value: 'Donnerstag, 14. Januar 2027' },
                { label: 'Uhrzeit', value: '10:30 Uhr' },
                { label: 'Ort', value: 'Musterstraße 12, 12345 Musterstadt' },
            ],
        },
        { kind: 'BUTTON', label: 'Termin ansehen', url: 'https://www.example.com' },
        { kind: 'SIGNATURE', text: 'Bis bald\nOfenhaus Müller', lines: [] },
    ],
    areas: {
        contact: { userId: 1, name: 'Jana Petersen', role: 'Beratung und Planung', phone: '030 1234567', email: 'info@example.com', hasPortrait: false },
        steps: ['Beratung im Studio', 'Aufmaß bei dir zu Hause', 'Montage an einem Tag'],
        rating: { average: 4.8, answerCount: 128 },
        quote: 'Von der Beratung bis zur Montage hat alles gepasst.',
        awards: [],
        place: {
            name: 'Ofenhaus Müller',
            addressLines: ['Musterstraße 12', '12345 Musterstadt'],
            routeUrl: 'https://www.example.com/route',
            openingHours: ['Mo–Fr 9–18 Uhr'],
        },
        social: [{ label: 'Instagram', url: 'https://www.example.com/instagram' }],
    },
    labels: {
        contact: 'Deine Ansprechpartnerin',
        writeEmail: 'E-Mail schreiben',
        steps: 'So geht’s weiter',
        voices: 'Das sagen unsere Kunden',
        rating: '{0} von 5',
        ratingCount: 'aus {1} Bewertungen',
        quote: '„{0}“',
        quoteSource: 'Aus unserer Kundenumfrage',
        awards: 'Ausgezeichnet',
        place: 'So findest du uns',
        route: 'Route planen',
        openingHours: 'Öffnungszeiten',
    },
};
