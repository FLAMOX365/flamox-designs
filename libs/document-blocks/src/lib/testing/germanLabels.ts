// #region Imports

import { DocumentIntl } from '@flamox365/document-model';

// #endregion

/**
 * The German labels of the documents in the fixture. The sealed files of issued documents contain them.
 *
 * @public
 */
export const germanLabels = new DocumentIntl('de-DE').assign({
    'page.number': 'Seite {0} von {1}',
    'page.documentNumber': 'Nr. {0}',
    'cover.lead': 'Ihr',
    'positions.position': 'Pos.',
    'positions.service': 'Leistung',
    'positions.quantity': 'Menge',
    'positions.unitPrice': 'Einzelpreis',
    'positions.amount': 'Gesamt',
    'positions.carriedFrom': 'Übertrag von Seite {0}',
    'positions.carriedTo': 'Übertrag auf Seite {0}',
    'signature.placeAndDate': 'Ort, Datum',
    'contact.title': 'Ihr Ansprechpartner',
    'steps.title': 'So geht’s weiter',
    'reputation.title': 'Das sagen unsere Kunden',
    'reputation.quote': '„{0}“',
    'reputation.rating': '{0} von 5',
    'reputation.ratingCount': 'aus {0} Bewertungen',
    'place.title': 'So finden Sie uns',
    'awards.title': 'Ausgezeichnet',
    'payment.heading': 'Bequem per QR-Code bezahlen',
    'payment.instruction': 'Scannen Sie den Code mit Ihrer Banking-App. Betrag und Verwendungszweck sind schon ausgefüllt.',
    'payment.reference': 'Verwendungszweck',
    'payment.shortHeading': 'Per QR-Code bezahlen',
    'payment.shortInstruction': 'Einfach mit der Banking-App scannen.',
    'payment.codeInstruction': 'Code mit der Banking-App scannen.',
    'payment.shortReference': 'Zweck',
    'payment.sentence': 'Bitte überweisen Sie den Betrag auf das Konto {0} ({1}) und geben Sie als Verwendungszweck {2} an.',
    'issued.number': 'Nummer',
    'issued.contact': 'Ansprechpartner',
    'issued.payment': 'Zahlung',
    'issued.agreement': 'Was wir vereinbaren',
    'issued.greeting': 'Guten Tag',
    'issued.author': 'Zusammengestellt von {0}',
    'issued.introduction': 'auf den nächsten Seiten finden Sie Ihr persönliches {0}: {1}.',
});
