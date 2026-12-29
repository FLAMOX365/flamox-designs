// #region Imports

import { ChoiceField } from '../fields/ChoiceField.js';
import { CollectionField } from '../fields/CollectionField.js';
import { ImageField } from '../fields/ImageField.js';
import { ImageListField } from '../fields/ImageListField.js';
import { NumberField } from '../fields/NumberField.js';
import { ReferenceField } from '../fields/ReferenceField.js';
import { SelectionField } from '../fields/SelectionField.js';
import { TargetField } from '../fields/TargetField.js';
import { TargetListField } from '../fields/TargetListField.js';
import { TextField } from '../fields/TextField.js';
import { VideoField } from '../fields/VideoField.js';
import { BlockDefinition } from './BlockDefinition.js';
import { actionLabel, actionTarget, count, image, kicker, lead, longText, questions, starterQuestions, title, toggle, tone } from './commonFields.js';

// #endregion

const withImage = { property: 'background', equals: 'image' } as const;

/** Blocks for the home page and for free pages. */
export const freeBlocks = {
    hero: new BlockDefinition({
        name: 'Kopfbild',
        description: 'Große Überschrift mit Bild und bis zu zwei Knöpfen.',
        icon: 'image',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Finde den Ofen, der zu dir passt'),
            accent: new TextField({ label: 'Zweite Zeile, kursiv', maxLength: 80 }),
            lead: lead('Bei uns siehst du Öfen aus der Nähe, viele davon in Betrieb. Wir beraten dich, bauen ein und warten.', 'Unterzeile'),
            background: new ChoiceField({
                label: 'Hintergrund',
                options: [
                    { value: 'image', label: 'Bild' },
                    { value: 'color', label: 'Farbe' },
                    { value: 'gradient', label: 'Verlauf' },
                ],
                value: 'image',
            }),
            image: new ImageField({ label: 'Bild', value: 'starter:evening', requires: withImage }),
            actionLabel: actionLabel('Erster Knopf', 'Öfen ansehen'),
            actionTarget: actionTarget('products'),
            secondActionLabel: actionLabel('Zweiter Knopf', 'Termin vereinbaren'),
            secondActionTarget: actionTarget('booking'),
            moreLabel: new TextField({ label: 'Link unter den Knöpfen', maxLength: 60 }),
            moreTarget: actionTarget('products', 'Ziel vom Link'),
            imageNote: new TextField({ label: 'Schild auf dem Bild', maxLength: 40, requires: withImage }),
            imageNoteTarget: new TargetField({ label: 'Ziel vom Schild', value: 'exhibition', requires: withImage }),
            quickFacts: toggle('Schnellinfos zeigen', true, 'Öffnungszeiten, Telefon und nächster Termin.'),
        },
    }),
    introduction: new BlockDefinition({
        name: 'Vorstellung',
        description: 'Wer ihr seid, mit Bild.',
        icon: 'textParagraph',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Bei uns dreht sich alles ums Feuer'),
            lead: longText(
                'Erzähl hier, wie alles angefangen hat und wer heute zu euch gehört.\n\nWas macht ihr anders als andere? Ein paar ehrliche Sätze reichen.',
            ),
            image: image('starter:building'),
            side: new ChoiceField({
                label: 'Bild steht',
                options: [
                    { value: 'left', label: 'Links' },
                    { value: 'right', label: 'Rechts' },
                ],
                value: 'left',
                hint: 'Auf dem Handy steht das Bild immer über dem Text.',
                requires: { ignoredBy: ['focus'], reason: 'Im Design „Fokus“ steht das Bild immer über dem Text.' },
            }),
            actionLabel: actionLabel('Knopftext', 'Team kennenlernen'),
            actionTarget: actionTarget('team'),
            tone: tone(),
        },
    }),
    services: new BlockDefinition({
        name: 'Leistungen',
        description: 'Was ihr macht, mit Symbol oder Bild.',
        icon: 'hammer',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Von der Idee bis zum Feuer'),
            lead: lead('Du hast eine Ansprechperson für alles.'),
            look: new ChoiceField({
                label: 'Darstellung',
                options: [
                    { value: 'icon', label: 'Symbole' },
                    { value: 'image', label: 'Bilder' },
                ],
                value: 'icon',
            }),
            picked: new ReferenceField({ label: 'Leistungen', source: 'services' }),
            tone: tone(),
        },
    }),
    process: new BlockDefinition({
        name: 'Ablauf',
        description: 'Schritt für Schritt bis zum fertigen Ofen.',
        icon: 'processDiagram',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('So läuft es ab'),
            lead: lead('Vom ersten Besuch bis zum ersten Feuer.'),
            steps: new CollectionField({
                label: 'Schritte',
                addLabel: 'Schritt hinzufügen',
                limit: 8,
                fields: {
                    name: new TextField({ label: 'Titel', maxLength: 80 }),
                    text: new TextField({ label: 'Text', maxLength: 400, multiline: true }),
                },
                value: [
                    { name: 'Kennenlernen', text: 'Du besuchst uns oder schickst uns ein Foto von deinem Raum.' },
                    { name: 'Vor Ort messen', text: 'Wir prüfen Aufstellort, Schornstein und Abstände.' },
                    { name: 'Angebot', text: 'Du bekommst ein Angebot mit allem, was dazugehört.' },
                    { name: 'Einbau', text: 'Wir bauen deinen Ofen ein und machen mit dir das erste Feuer.' },
                ],
            }),
            actionLabel: actionLabel('Erster Knopf'),
            actionTarget: actionTarget('booking'),
            secondActionLabel: actionLabel('Zweiter Knopf'),
            secondActionTarget: actionTarget('service'),
            tone: tone(),
        },
    }),
    products: new BlockDefinition({
        name: 'Öfen',
        description: 'Artikel aus deinem Katalog: ausgewählte, neue oder alle einer Bauart, Marke oder Baureihe.',
        icon: 'flame',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Diese Öfen kannst du bei uns anfassen'),
            lead: lead('Eine Auswahl aus unserer Ausstellung.'),
            source: new ChoiceField({
                label: 'Welche Öfen',
                options: [
                    { value: 'picked', label: 'Selbst auswählen' },
                    { value: 'new', label: 'Die neuesten' },
                    { value: 'category', label: 'Alle einer Bauart' },
                    { value: 'manufacturer', label: 'Alle einer Marke' },
                    { value: 'series', label: 'Alle einer Baureihe' },
                ],
                value: 'picked',
            }),
            picked: new ReferenceField({ label: 'Auswahl', source: 'products', initial: 6, requires: { property: 'source', equals: 'picked' } }),
            category: new ReferenceField({ label: 'Bauart', source: 'categories', initial: 1, requires: { property: 'source', equals: 'category' } }),
            manufacturer: new ReferenceField({ label: 'Marke', source: 'manufacturers', initial: 1, requires: { property: 'source', equals: 'manufacturer' } }),
            series: new ReferenceField({ label: 'Baureihe', source: 'series', initial: 1, requires: { property: 'source', equals: 'series' } }),
            count: new ChoiceField({
                label: 'Anzahl',
                options: [
                    { value: '3', label: '3' },
                    { value: '4', label: '4' },
                    { value: '6', label: '6' },
                    { value: '8', label: '8' },
                ],
                value: '4',
                requires: { property: 'source', equals: 'new' },
            }),
            actionLabel: actionLabel('Knopftext', 'Alle Öfen ansehen'),
            actionTarget: actionTarget('products'),
            tone: tone(),
        },
    }),
    categories: new BlockDefinition({
        name: 'Kategorien',
        description: 'Direkter Einstieg nach Bauart.',
        icon: 'table',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Wonach suchst du?'),
            lead: lead(''),
            picked: new ReferenceField({ label: 'Kategorien', source: 'categories', initial: 4 }),
            links: new TargetListField({ label: 'Weitere Links darunter' }),
            tone: tone(),
        },
    }),
    manufacturers: new BlockDefinition({
        name: 'Marken',
        description: 'Hersteller, die ihr führt.',
        icon: 'verified',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Marken, die wir führen'),
            picked: new ReferenceField({ label: 'Marken', source: 'manufacturers' }),
            tone: tone(),
        },
    }),
    projects: new BlockDefinition({
        name: 'Kundenprojekte',
        description: 'Eingebaute Öfen mit Fotos.',
        icon: 'image',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Bei Kunden eingebaut'),
            lead: lead('So sehen unsere Öfen in echten Häusern aus.'),
            picked: new ReferenceField({ label: 'Projekte', source: 'projects' }),
            actionLabel: actionLabel('Knopftext', 'Alle Projekte'),
            actionTarget: actionTarget('projects'),
            tone: tone(),
        },
    }),
    reviews: new BlockDefinition({
        name: 'Stimmen',
        description: 'Bewertungen eurer Kunden.',
        icon: 'chatMultiple',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Das sagen unsere Kunden'),
            lead: lead(''),
            average: toggle('Durchschnitt zeigen', true),
            source: toggle('Quelle zeigen', false),
            count: count('3', '1', '2', '3', '4'),
            actionLabel: actionLabel('Knopftext'),
            actionTarget: actionTarget('projects'),
            tone: tone(),
        },
    }),
    awards: new BlockDefinition({
        name: 'Auszeichnungen',
        description: 'Meisterbrief, Verband und Siegel.',
        icon: 'medal',
        placement: 'free',
        fields: { kicker: kicker(), title: title('Darauf kannst du dich verlassen'), tone: tone() },
    }),
    sites: new BlockDefinition({
        name: 'Standorte',
        description: 'Adressen und Öffnungszeiten.',
        icon: 'location',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Komm vorbei'),
            lead: lead('Hier findest du uns.'),
            picked: new ReferenceField({ label: 'Standorte', source: 'sites' }),
            hours: toggle('Öffnungszeiten zeigen', true),
            person: toggle('Ansprechperson zeigen', false),
            area: toggle('Orte in der Nähe zeigen', false),
            booking: toggle('Terminknopf zeigen', false),
            hoursLinkLabel: new TextField({ label: 'Link unter den Öffnungszeiten', maxLength: 40, hint: 'Ohne Text erscheint kein Link.' }),
            hoursLinkTarget: actionTarget('contact', 'Ziel vom Link'),
            tone: tone(),
        },
    }),
    questions: new BlockDefinition({
        name: 'Fragen',
        description: 'Häufige Fragen zum Aufklappen.',
        icon: 'chatQuestion',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Häufige Fragen'),
            questions: questions(starterQuestions),
            actionLabel: actionLabel('Erster Knopf'),
            actionTarget: actionTarget('booking'),
            secondActionLabel: actionLabel('Zweiter Knopf'),
            secondActionTarget: actionTarget('sites'),
            tone: tone(),
        },
    }),
    callToAction: new BlockDefinition({
        name: 'Kontaktaufruf',
        description: 'Auffälliger Abschluss mit Knopf.',
        icon: 'call',
        placement: 'free',
        fields: {
            title: title('Lass uns über deinen Ofen reden'),
            lead: lead('Bring gern Fotos und Maße von deinem Raum mit.'),
            image: image('starter:flame'),
            actionLabel: actionLabel('Erster Knopf', 'Termin vereinbaren'),
            actionTarget: actionTarget('booking'),
            secondActionLabel: actionLabel('Zweiter Knopf', 'Anrufen'),
            secondActionTarget: actionTarget('phone'),
        },
    }),
    text: new BlockDefinition({
        name: 'Text',
        description: 'Freier Text mit Überschrift.',
        icon: 'typography',
        placement: 'free',
        requiresText: ['title', 'lead'],
        fields: {
            kicker: kicker(),
            title: title('Was bei der Montage passiert'),
            lead: longText(
                'Zuerst schützen wir Boden und Möbel und bereiten den Anschluss vor.\n\nDanach stellen wir den Ofen auf, schließen ihn an und machen gemeinsam mit dir das erste Feuer.',
            ),
            tone: tone(),
        },
    }),
    comparisonTable: new BlockDefinition({
        name: 'Tabelle',
        description: 'Leistungen oder Pakete vergleichen.',
        icon: 'table',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Welche Wartung passt?'),
            firstColumn: new TextField({ label: 'Erste Spalte', maxLength: 40, value: 'Einmalig' }),
            secondColumn: new TextField({ label: 'Zweite Spalte', maxLength: 40, value: 'Jedes Jahr' }),
            rows: new CollectionField({
                label: 'Zeilen',
                addLabel: 'Zeile hinzufügen',
                limit: 20,
                fields: {
                    name: new TextField({ label: 'Leistung', maxLength: 80 }),
                    first: new TextField({ label: 'Erste Spalte', maxLength: 40, hint: '„Ja“ und „Nein“ erscheinen als Zeichen.' }),
                    second: new TextField({ label: 'Zweite Spalte', maxLength: 40 }),
                },
                value: [
                    { name: 'Dichtungen prüfen', first: 'Ja', second: 'Ja' },
                    { name: 'Scheibe reinigen', first: 'Ja', second: 'Ja' },
                    { name: 'Schamotte ausbessern', first: 'Auf Wunsch', second: 'Ja' },
                    { name: 'Rauchrohr reinigen', first: 'Nein', second: 'Ja' },
                ],
            }),
            tone: tone(),
        },
    }),
    gallery: new BlockDefinition({
        name: 'Galerie',
        description: 'Mehrere Bilder nebeneinander.',
        icon: 'image',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Ein Blick in unsere Räume'),
            images: new ImageListField({
                label: 'Bilder',
                value: ['starter:exhibition', 'starter:day', 'starter:loft', 'starter:country-house', 'starter:new-building'],
            }),
            tone: tone(),
        },
    }),
    video: new BlockDefinition({
        name: 'Video',
        description: 'Startet erst, wenn jemand darauf klickt.',
        icon: 'play',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Richtig anzünden in zwei Minuten'),
            lead: lead('So bleibt die Scheibe sauber und es raucht kaum.'),
            videoUrl: new VideoField({ label: 'Link zum Video', hint: 'Von YouTube oder Vimeo. Ohne Link erscheint der Abschnitt nicht.' }),
            image: image('starter:flame', 'Vorschaubild'),
            tone: tone(),
        },
    }),
    costCalculator: new BlockDefinition({
        name: 'Kostenrechner',
        description: 'Besucher schätzen die Kosten selbst ein.',
        icon: 'chartKpi',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Was kostet dein Ofen ungefähr?'),
            lead: lead('Stell ein, was du dir vorstellst. Das Ergebnis ist eine grobe Schätzung.'),
            positions: new CollectionField({
                label: 'Regler',
                addLabel: 'Regler hinzufügen',
                limit: 6,
                fields: {
                    name: new TextField({ label: 'Name', maxLength: 60 }),
                    minimum: new NumberField({ label: 'Von', minimum: 0, maximum: 100_000, value: 0 }),
                    maximum: new NumberField({ label: 'Bis', minimum: 0, maximum: 100_000, value: 5000 }),
                    initial: new NumberField({ label: 'Am Anfang', minimum: 0, maximum: 100_000, value: 1000 }),
                },
                value: [
                    { name: 'Ofen', minimum: 2000, maximum: 12_000, initial: 4200 },
                    { name: 'Schornstein', minimum: 0, maximum: 6000, initial: 1800 },
                    { name: 'Montage und Anschluss', minimum: 500, maximum: 3500, initial: 1350 },
                ],
            }),
            footnote: lead('Den genauen Preis bekommst du nach einem Termin bei dir zu Hause.', 'Hinweis darunter'),
            tone: tone(),
        },
    }),
    team: new BlockDefinition({
        name: 'Team',
        description: 'Personen mit Bild und Terminlink.',
        icon: 'people',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Diese Leute beraten dich'),
            lead: lead('Such dir aus, mit wem du sprechen möchtest.', 'Einleitung', 600),
            picked: new ReferenceField({ label: 'Personen', source: 'people' }),
            booking: toggle('Terminlink zeigen', true),
            tone: tone(),
        },
    }),
    guide: new BlockDefinition({
        name: 'Ratgeber',
        description: 'Beiträge mit Thema und Datum.',
        icon: 'book',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Gut zu wissen'),
            lead: lead('Kurze Antworten rund um Holz, Ofen und Schornstein.'),
            picked: new ReferenceField({ label: 'Beiträge', source: 'posts' }),
            topics: toggle('Themen zum Filtern zeigen', true),
            tone: tone(),
        },
    }),
    enquiry: new BlockDefinition({
        name: 'Anfrage',
        description: 'Formular für Angebot, Service oder Fragen.',
        icon: 'mail',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Schreib uns'),
            lead: lead('Wir melden uns so schnell wie möglich.'),
            forms: new SelectionField({
                label: 'Formulare',
                options: [
                    { value: 'offer', label: 'Angebot' },
                    { value: 'availability', label: 'Verfügbarkeit' },
                    { value: 'service', label: 'Service' },
                    { value: 'general', label: 'Allgemeine Frage' },
                ],
            }),
            tone: tone(),
        },
    }),
    productFinder: new BlockDefinition({
        name: 'Ofenfinder',
        description: 'Vier Fragen führen zu passenden Öfen.',
        icon: 'lightbulb',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Welcher Ofen passt zu dir?'),
            lead: lead('Beantworte vier kurze Fragen und du siehst passende Modelle.'),
            tone: tone(),
        },
    }),
} as const;
