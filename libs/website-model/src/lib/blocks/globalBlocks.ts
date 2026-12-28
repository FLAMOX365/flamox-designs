// #region Imports

import { ChoiceField } from '../fields/ChoiceField.js';
import { DateField } from '../fields/DateField.js';
import { SwitchField } from '../fields/SwitchField.js';
import { TextField } from '../fields/TextField.js';
import { BlockDefinition } from './BlockDefinition.js';
import { actionLabel, actionTarget, lead, linkGroups, toggle } from './commonFields.js';

// #endregion

/** Blocks that appear on every page. */
export const globalBlocks = {
    notice: new BlockDefinition({
        name: 'Hinweisleiste',
        description: 'Kurze Nachricht ganz oben, zum Beispiel für Betriebsferien.',
        icon: 'speaker',
        placement: 'global',
        requiresText: ['title'],
        fields: {
            title: new TextField({ label: 'Nachricht', maxLength: 120 }),
            actionLabel: new TextField({ label: 'Linktext', maxLength: 40, hint: 'Ohne Text erscheint kein Link.' }),
            actionTarget: actionTarget('contact', 'Ziel vom Link'),
            from: new DateField({ label: 'Zeigen ab' }),
            until: new DateField({
                label: 'Zeigen bis',
                hint: 'Davor und danach ist die Leiste nicht zu sehen. Im Designer siehst du sie trotzdem, solange sie ausgewählt ist.',
            }),
        },
    }),
    header: new BlockDefinition({
        name: 'Kopfbereich',
        description: 'Logo, Menü und der wichtigste Knopf.',
        icon: 'windowPointer',
        placement: 'global',
        fields: {
            logo: new ChoiceField({
                label: 'Logo',
                options: [
                    { value: 'both', label: 'Zeichen und Name' },
                    { value: 'name', label: 'Nur Name' },
                    { value: 'sign', label: 'Nur Zeichen' },
                    { value: 'plate', label: 'Schild' },
                ],
                value: 'both',
            }),
            actionLabel: actionLabel('Knopftext', 'Termin vereinbaren'),
            actionTarget: actionTarget('booking'),
            search: new SwitchField({ label: 'Suche zeigen', value: true, requires: { page: 'products' } }),
            wishlist: new SwitchField({ label: 'Merkliste zeigen', value: true, requires: { page: 'finder' } }),
            phone: toggle('Telefonnummer zeigen', false, 'Auf dem Handy erscheint dafür ein Hörer an der Stelle der Suche.'),
            sticky: toggle('Beim Scrollen oben halten', true),
            breadcrumbs: toggle('Weg zur Seite zeigen', false, 'Zum Beispiel: Startseite / Standorte / Seedorf.'),
            menu: new ChoiceField({
                label: 'Menü',
                options: [
                    { value: 'pages', label: 'Alle Seiten' },
                    { value: 'groups', label: 'Mit Untermenüs' },
                ],
                value: 'pages',
            }),
            groups: linkGroups({
                label: 'Untermenüs',
                addLabel: 'Untermenü hinzufügen',
                limit: 7,
                property: 'menu',
                equals: 'groups',
                hint: 'Gilt, wenn du beim Menü „Mit Untermenüs“ wählst.',
            }),
        },
    }),
    footer: new BlockDefinition({
        name: 'Fußbereich',
        description: 'Kontakt, Öffnungszeiten und Rechtliches am Ende jeder Seite.',
        icon: 'rectangle',
        placement: 'global',
        fields: {
            lead: lead('Öfen und Kamine zum Anfassen. Beratung, Einbau und Wartung aus einer Hand.', 'Kurz über euch'),
            hours: toggle('Öffnungszeiten zeigen', true),
            awards: toggle('Auszeichnungen zeigen', true),
            nearby: toggle('Orte in der Nähe zeigen', false),
            social: toggle('Soziale Netzwerke zeigen', false, 'Die Adressen kommen aus deinen Firmendaten.'),
            columns: new ChoiceField({
                label: 'Links',
                options: [
                    { value: 'auto', label: 'Automatisch' },
                    { value: 'own', label: 'Eigene Spalten' },
                ],
                value: 'auto',
            }),
            sites: new SwitchField({ label: 'Alle Standorte zeigen', value: true, requires: { property: 'columns', equals: 'auto' } }),
            menu: new SwitchField({
                label: 'Menü wiederholen',
                value: true,
                hint: 'Bei „Eigene Spalten“ legst du Menü und Standorte unten selbst fest.',
                requires: { property: 'columns', equals: 'auto' },
            }),
            groups: linkGroups({
                label: 'Eigene Spalten',
                addLabel: 'Spalte hinzufügen',
                limit: 4,
                property: 'columns',
                equals: 'own',
                hint: 'Gilt, wenn du bei den Links „Eigene Spalten“ wählst.',
            }),
        },
    }),
    consent: new BlockDefinition({
        name: 'Einwilligung',
        description: 'Fragt Besucher, bevor etwas gemessen wird.',
        icon: 'shieldCheck',
        placement: 'global',
        fields: {
            measure: toggle('Besuche messen', false, 'Sobald du misst, erscheint die Einwilligung. Sie lässt sich dann nicht ausschalten.'),
            advertising: new SwitchField({
                label: 'Werbung messen',
                hint: 'Besucher können das getrennt ablehnen.',
                requires: { property: 'measure' },
            }),
            title: new TextField({ label: 'Überschrift', maxLength: 80, value: 'Dürfen wir mitzählen?', requires: { property: 'measure' } }),
            lead: new TextField({
                label: 'Text',
                maxLength: 400,
                multiline: true,
                value: 'Wir möchten wissen, welche Seiten dir helfen. Dafür brauchen wir dein Einverständnis. Ohne geht alles genauso.',
                requires: { property: 'measure' },
            }),
        },
    }),
} as const;
