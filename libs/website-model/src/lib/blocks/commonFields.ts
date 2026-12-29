// #region Imports

import { ChoiceField } from '../fields/ChoiceField.js';
import { CollectionField } from '../fields/CollectionField.js';
import { ImageField } from '../fields/ImageField.js';
import { SwitchField } from '../fields/SwitchField.js';
import { TargetField } from '../fields/TargetField.js';
import { TargetListField } from '../fields/TargetListField.js';
import { TextField } from '../fields/TextField.js';

// #endregion

export const kicker = () => new TextField({ label: 'Kleine Zeile darüber', maxLength: 60 });
export const title = (value: string) => new TextField({ label: 'Überschrift', maxLength: 120, value });
export const lead = (value: string, label = 'Text darunter', maxLength = 240) => new TextField({ label, maxLength, multiline: true, value });
export const longText = (value: string) => new TextField({ label: 'Text', maxLength: 3000, multiline: true, value });
export const toggle = (label: string, value: boolean, hint?: string) => new SwitchField({ label, value, hint });
export const image = (value: string, label = 'Bild') => new ImageField({ label, value });
export const actionLabel = (label: string, value = '') => new TextField({ label, maxLength: 40, value, hint: 'Ohne Text erscheint kein Knopf.' });
export const actionTarget = (value: string, label = 'Ziel vom Knopf') => new TargetField({ label, value });

export const tone = () =>
    new ChoiceField({
        label: 'Hintergrund',
        compact: true,
        options: [
            { value: 'auto', label: 'Wie im Design' },
            { value: 'plain', label: 'Ohne Farbe' },
            { value: 'soft', label: 'Grundton' },
            { value: 'tint', label: 'Hauptfarbe, ganz zart' },
            { value: 'main', label: 'Hauptfarbe' },
        ],
        value: 'auto',
    });

export const count = <TValue extends string>(value: NoInfer<TValue>, ...values: TValue[]) =>
    new ChoiceField({ label: 'Anzahl', options: values.map((entry) => ({ value: entry, label: entry })), value });

export const questions = (value: { question: string; answer: string }[], optional = false) =>
    new CollectionField({
        optional,
        label: 'Fragen',
        addLabel: 'Frage hinzufügen',
        limit: 20,
        fields: {
            question: new TextField({ label: 'Frage', maxLength: 160 }),
            answer: new TextField({ label: 'Antwort', maxLength: 1000, multiline: true }),
        },
        value,
    });

export const linkGroups = (options: { label: string; addLabel: string; limit: number; property: string; equals: string; hint: string }) =>
    new CollectionField({
        label: options.label,
        addLabel: options.addLabel,
        limit: options.limit,
        hint: options.hint,
        optional: true,
        requires: { property: options.property, equals: options.equals },
        fields: {
            name: new TextField({ label: 'Name', maxLength: 30 }),
            links: new TargetListField({ label: 'Einträge' }),
        },
    });

export const starterQuestions = [
    {
        question: 'Brauche ich einen Schornstein?',
        answer: 'Für einen Holzofen ja. Ein Außenschornstein lässt sich oft nachrüsten. Wir schauen uns gern an, was bei dir möglich ist.',
    },
    {
        question: 'Wie lange dauert es bis zum ersten Feuer?',
        answer: 'Das hängt vom Ofen und vom Anschluss ab. Nach dem Termin bei dir nennen wir dir einen Zeitraum.',
    },
    { question: 'Nehmt ihr meinen alten Ofen mit?', answer: 'Sprich uns einfach darauf an. Den Ausbau nehmen wir als eigenen Punkt ins Angebot auf.' },
    {
        question: 'Wie viel Leistung brauche ich?',
        answer: 'Das hängt von der Größe und der Dämmung deines Raums ab. Wir rechnen es für dich genau aus.',
    },
];
