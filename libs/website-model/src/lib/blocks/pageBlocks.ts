// #region Imports

import { ChoiceField } from '../fields/ChoiceField.js';
import { ImageListField } from '../fields/ImageListField.js';
import { ReferenceField } from '../fields/ReferenceField.js';
import { SelectionField } from '../fields/SelectionField.js';
import { SwitchField } from '../fields/SwitchField.js';
import { TextField } from '../fields/TextField.js';
import { BlockDefinition } from './BlockDefinition.js';
import { count, image, kicker, lead, questions, starterQuestions, title, toggle } from './commonFields.js';

// #endregion

/** Blocks that belong to a page with a fixed structure. */
export const pageBlocks = {
    /* Product list */
    listingIntro: new BlockDefinition({
        name: 'Überschrift',
        description: 'Titel der Artikelliste.',
        icon: 'typography',
        placement: 'fixed',
        fields: { kicker: kicker(), title: title('Unsere Öfen'), lead: lead('Alle Modelle, die wir liefern, einbauen und warten.') },
    }),
    listingSearch: new BlockDefinition({
        name: 'Suche',
        description: 'Suche nach Name, Marke oder Bauart.',
        icon: 'search',
        placement: 'fixed',
        fields: { placeholder: new TextField({ label: 'Text im Suchfeld', maxLength: 60, value: 'Modell oder Marke suchen' }) },
    }),
    listingCategories: new BlockDefinition({
        name: 'Kategorien',
        description: 'Auswahl nach Bauart.',
        icon: 'table',
        placement: 'fixed',
        fields: { image: toggle('Mit Bild', true), picked: new ReferenceField({ label: 'Kategorien', source: 'categories', initial: 4 }) },
    }),
    listingFilter: new BlockDefinition({
        name: 'Filter',
        description: 'Welche Filter Besucher sehen.',
        icon: 'filter',
        placement: 'fixed',
        fields: {
            picked: new SelectionField({
                label: 'Sichtbare Filter',
                hint: 'Was man auswählen kann, erscheint erst nach einer Suche oder einem Filter: höchstens acht Filter, die zu vielen gefundenen Artikeln passen.',
                optional: true,
                options: [
                    { value: 'category', label: 'Bauart' },
                    { value: 'manufacturer', label: 'Marke' },
                    { value: 'series', label: 'Baureihe' },
                    { value: 'power', label: 'Leistung' },
                    { value: 'width', label: 'Breite' },
                    { value: 'height', label: 'Höhe' },
                    { value: 'depth', label: 'Tiefe' },
                    { value: 'price', label: 'Preis' },
                    { value: 'flue', label: 'Rauchrohr' },
                    { value: 'glass', label: 'Sichtscheibe' },
                    { value: 'energy', label: 'Energieklasse' },
                    { value: 'feature', label: 'Ausstattung' },
                    { value: 'site', label: 'Ausgestellt in' },
                    { value: 'choices', label: 'Alles, was man auswählen kann, zum Beispiel Farbe' },
                ],
            }),
        },
    }),
    listingResults: new BlockDefinition({
        name: 'Artikelkarten',
        description: 'Was auf jeder Karte steht.',
        icon: 'flame',
        placement: 'fixed',
        fields: {
            facts: toggle('Leistung und Maße zeigen', true),
            energyLabel: toggle('Energielabel zeigen', true),
            compare: new SwitchField({ label: 'Vergleichen anbieten', value: true, requires: { page: 'finder' } }),
            sort: new ChoiceField({
                label: 'Reihenfolge am Anfang',
                compact: true,
                options: [
                    { value: 'new', label: 'Neueste zuerst' },
                    { value: 'name', label: 'Nach Name' },
                    { value: 'power', label: 'Nach Leistung' },
                    { value: 'price', label: 'Nach Preis' },
                ],
                value: 'new',
            }),
        },
    }),
    /* Product page */
    productMedia: new BlockDefinition({
        name: 'Bilder',
        description: 'Bilder aus dem Katalog.',
        icon: 'image',
        placement: 'fixed',
        fields: { room: toggle('Bild im Raum zeigen', true) },
    }),
    productPrice: new BlockDefinition({
        name: 'Preis und Anfrage',
        description: 'Preis aus dem Katalog und der Knopf zur Anfrage.',
        icon: 'money',
        placement: 'fixed',
        fields: {
            actionLabel: new TextField({ label: 'Knopftext', maxLength: 40, value: 'Angebot anfragen' }),
            note: new TextField({ label: 'Hinweis zum Preis', maxLength: 120, value: 'Ofen ohne Zubehör und Montage', requires: { prices: true } }),
        },
    }),
    productOptions: new BlockDefinition({
        name: 'Konfigurator',
        description: 'Ausführung und Ausstattung auswählen.',
        icon: 'brush',
        placement: 'fixed',
        fields: { title: title('Stell dir deinen Ofen zusammen') },
    }),
    productData: new BlockDefinition({
        name: 'Technische Daten',
        description: 'Werte aus dem Katalog.',
        icon: 'listBar',
        placement: 'fixed',
        fields: {
            title: title('Technische Daten'),
            picked: new SelectionField({
                label: 'Sichtbare Werte',
                options: [
                    { value: 'manufacturer', label: 'Marke' },
                    { value: 'series', label: 'Baureihe' },
                    { value: 'power', label: 'Leistung' },
                    { value: 'efficiency', label: 'Wirkungsgrad' },
                    { value: 'size', label: 'Maße' },
                    { value: 'weight', label: 'Gewicht' },
                    { value: 'flue', label: 'Rauchrohr' },
                    { value: 'glass', label: 'Sichtscheibe' },
                    { value: 'firebox', label: 'Feuerraum' },
                    { value: 'features', label: 'Ausstattung' },
                ],
            }),
        },
    }),
    energyLabel: new BlockDefinition({
        name: 'Energielabel',
        description: 'Label und Datenblatt.',
        icon: 'leaf',
        placement: 'fixed',
        fields: {},
    }),
    productDocuments: new BlockDefinition({
        name: 'Unterlagen',
        description: 'Anleitungen und Datenblätter zum Laden.',
        icon: 'documentArrowDown',
        placement: 'fixed',
        fields: { title: title('Unterlagen') },
    }),
    productVideo: new BlockDefinition({
        name: 'Video',
        description: 'Video zum Modell, falls vorhanden.',
        icon: 'play',
        placement: 'fixed',
        fields: { title: title('So sieht das Feuer aus') },
    }),
    productLocations: new BlockDefinition({
        name: 'Hier ausgestellt',
        description: 'Standorte, an denen der Ofen steht.',
        icon: 'buildingRetail',
        placement: 'fixed',
        fields: { title: title('Hier kannst du ihn ansehen') },
    }),
    productQuestions: new BlockDefinition({
        name: 'Beratung und Fragen',
        description: 'Deine Beratung zum Artikel und Fragen dazu. Die Fragen hier stehen bei allen Artikeln.',
        icon: 'chatQuestion',
        placement: 'fixed',
        fields: { title: title('Fragen zu diesem Ofen'), questions: questions(starterQuestions.slice(0, 2), true) },
    }),
    similarProducts: new BlockDefinition({
        name: 'Ähnliche Modelle',
        description: 'Vorschläge mit ähnlicher Bauart und Leistung.',
        icon: 'flame',
        placement: 'fixed',
        fields: { title: title('Das könnte auch passen'), count: count('3', '2', '3', '4') },
    }),
    /* Finder */
    productComparison: new BlockDefinition({
        name: 'Vergleich',
        description: 'Bis zu drei Öfen nebeneinander.',
        icon: 'arrowBounce',
        placement: 'fixed',
        fields: { title: title('Öfen vergleichen') },
    }),
    wishlist: new BlockDefinition({
        name: 'Merkliste',
        description: 'Gemerkte Öfen, bleibt im Browser des Besuchers.',
        icon: 'bookmark',
        placement: 'fixed',
        fields: { title: title('Deine Merkliste') },
    }),
    /* Exhibition */
    exhibitionIntro: new BlockDefinition({
        name: 'Einleitung',
        description: 'Titel und Bild der Ausstellung.',
        icon: 'typography',
        placement: 'fixed',
        fields: {
            kicker: kicker(),
            title: title('Unsere Ausstellung'),
            lead: lead('Ruf kurz an, wenn du einen bestimmten Ofen brennen sehen möchtest.'),
            image: image('starter:exhibition'),
        },
    }),
    exhibitionList: new BlockDefinition({
        name: 'Ausstellungsstücke',
        description: 'Welche Öfen wo stehen.',
        icon: 'buildingRetail',
        placement: 'fixed',
        fields: {
            picked: new ReferenceField({ label: 'Standorte', source: 'sites' }),
            group: new ChoiceField({
                label: 'Ordnen nach',
                options: [
                    { value: 'site', label: 'Standort' },
                    { value: 'category', label: 'Bauart' },
                ],
                value: 'site',
            }),
            until: toggle('Zeitraum zeigen', true),
        },
    }),
    /* Sites */
    sitesIntro: new BlockDefinition({
        name: 'Einleitung',
        description: 'Titel der Übersicht.',
        icon: 'typography',
        placement: 'fixed',
        fields: {
            kicker: kicker(),
            title: title('Unsere Standorte'),
            lead: lead('Gib deine Postleitzahl ein und wir zeigen dir das nächste Studio.'),
        },
    }),
    siteFinder: new BlockDefinition({
        name: 'Nächstes Studio',
        description: 'Suche per Postleitzahl und Karte.',
        icon: 'map',
        placement: 'fixed',
        fields: { map: toggle('Karte zeigen', true, 'Die Karte kommt von OpenFreeMap. Nenn den Dienst in deiner Datenschutzerklärung.') },
    }),
    siteIntro: new BlockDefinition({
        name: 'Vorstellung',
        description: 'Name, Adresse und Text des Standorts.',
        icon: 'textParagraph',
        placement: 'fixed',
        fields: {
            kicker: kicker(),
            lead: lead('Schau vorbei und lass dich beraten.', 'Text', 600),
            image: image('starter:exhibition'),
        },
    }),
    siteHours: new BlockDefinition({
        name: 'Öffnungszeiten',
        description: 'Kommen aus den Standortdaten.',
        icon: 'clock',
        placement: 'fixed',
        fields: { title: title('Öffnungszeiten') },
    }),
    siteGallery: new BlockDefinition({
        name: 'Galerie',
        description: 'Bilder vom Standort.',
        icon: 'image',
        placement: 'fixed',
        fields: {
            images: new ImageListField({
                label: 'Bilder',
                hint: 'Eigene Bilder eines Standorts ersetzen diese hier.',
                value: ['starter:exhibition', 'starter:loft', 'starter:country-house'],
                optional: true,
            }),
        },
    }),
    siteContact: new BlockDefinition({
        name: 'Ansprechperson',
        description: 'Wer dich hier berät.',
        icon: 'person',
        placement: 'fixed',
        fields: { title: title('Deine Ansprechperson') },
    }),
    siteExhibition: new BlockDefinition({
        name: 'Ausstellung am Standort',
        description: 'Öfen, die hier stehen.',
        icon: 'buildingRetail',
        placement: 'fixed',
        fields: { title: title('Hier kannst du diese Öfen ansehen'), count: count('6', '3', '6', '12') },
    }),
    siteProjects: new BlockDefinition({
        name: 'Projekte vom Standort',
        description: 'Kundenprojekte, die dieser Standort umgesetzt hat.',
        icon: 'image',
        placement: 'fixed',
        fields: { title: title('Von hier aus eingebaut'), count: count('3', '3', '6') },
    }),
    siteArea: new BlockDefinition({
        name: 'Einzugsgebiet',
        description: 'Orte, in denen ihr einbaut.',
        icon: 'location',
        placement: 'fixed',
        fields: {
            title: title('Hier bauen wir ein'),
            map: toggle('Karte zeigen', true, 'Die Karte kommt von OpenFreeMap. Nenn den Dienst in deiner Datenschutzerklärung.'),
        },
    }),
    /* Single records and legal texts */
    projectDetails: new BlockDefinition({
        name: 'Projekt',
        description: 'Bilder, Text und der eingebaute Ofen.',
        icon: 'image',
        placement: 'fixed',
        fields: { product: toggle('Eingebauten Ofen zeigen', true), place: toggle('Ort zeigen', true) },
    }),
    postDetails: new BlockDefinition({
        name: 'Beitrag',
        description: 'Beitrag mit Datum und Thema.',
        icon: 'book',
        placement: 'fixed',
        fields: { date: toggle('Datum zeigen', true), more: toggle('Weitere Beiträge zeigen', true) },
    }),
    contactWays: new BlockDefinition({
        name: 'Kontaktwege',
        description: 'Telefon, E-Mail und Terminlink.',
        icon: 'call',
        placement: 'fixed',
        fields: {
            kicker: kicker(),
            title: title('So erreichst du uns'),
            lead: lead('Am schnellsten geht es mit einem Anruf.'),
            picked: new SelectionField({
                label: 'Anzeigen',
                options: [
                    { value: 'phone', label: 'Telefon' },
                    { value: 'email', label: 'E-Mail' },
                    { value: 'booking', label: 'Termin vereinbaren' },
                ],
            }),
        },
    }),
    imprint: new BlockDefinition({
        name: 'Impressum',
        description: 'Pflichtangaben aus deinen Firmendaten.',
        icon: 'document',
        placement: 'fixed',
        requiresText: ['text'],
        fields: {
            text: new TextField({ label: 'Impressum', maxLength: 60_000, multiline: true, hint: 'Prüfe die Angaben, bevor du veröffentlichst.' }),
        },
    }),
    privacy: new BlockDefinition({
        name: 'Datenschutz',
        description: 'Eure Datenschutzerklärung.',
        icon: 'shieldLock',
        placement: 'fixed',
        requiresText: ['text'],
        fields: { text: new TextField({ label: 'Datenschutztext', maxLength: 60_000, multiline: true }) },
    }),
} as const;
