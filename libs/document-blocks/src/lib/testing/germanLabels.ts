// #region Imports

import type { IDocumentLabels } from '@flamox365/document-model';

// #endregion

/**
 * The wording of the issued documents in the fixture. The package itself brings no texts, so the application passes its own.
 *
 * @public
 */
export const germanLabels: IDocumentLabels = {
    locale: 'de-DE',
    position: 'Pos.',
    service: 'Leistung',
    quantity: 'Menge',
    unitPrice: 'Einzelpreis',
    amount: 'Gesamt',
    placeAndDate: 'Ort, Datum',
    coverLead: 'Ihr',
    areas: {
        CONTACT: 'Ihr Ansprechpartner',
        STEPS: 'So geht’s weiter',
        REPUTATION: 'Das sagen unsere Kunden',
        PLACE: 'So finden Sie uns',
        AWARDS: 'Ausgezeichnet',
    },
    payment: {
        heading: 'Bequem per QR-Code bezahlen',
        instruction: 'Scannen Sie den Code mit Ihrer Banking-App. Betrag und Verwendungszweck sind schon ausgefüllt.',
        reference: 'Verwendungszweck',
        shortHeading: 'Per QR-Code bezahlen',
        shortInstruction: 'Einfach mit der Banking-App scannen.',
        codeInstruction: 'Code mit der Banking-App scannen.',
        shortReference: 'Zweck',
        sentence: ({ iban, beneficiaryName, remittance }) =>
            `Bitte überweisen Sie den Betrag auf das Konto ${iban} (${beneficiaryName}) und geben Sie als Verwendungszweck ${remittance} an.`,
    },
    issued: {
        number: 'Nummer',
        contact: 'Ansprechpartner',
        payment: 'Zahlung',
        agreement: 'Was wir vereinbaren',
        greeting: 'Guten Tag',
        author: (name) => `Zusammengestellt von ${name}`,
        introduction: (title, project) => `auf den nächsten Seiten finden Sie Ihr persönliches ${title}: ${project}.`,
    },
    page: (number, count) => `Seite ${number} von ${count}`,
    carriedFrom: (page) => `Übertrag von Seite ${page}`,
    carriedTo: (page) => `Übertrag auf Seite ${page}`,
    documentNumber: (number) => `Nr. ${number}`,
    quote: (words) => `„${words}“`,
    ratingAverage: (average) => `${average} von 5`,
    ratingCount: (count) => `aus ${count} Bewertungen`,
};
