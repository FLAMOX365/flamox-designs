// #region Imports

import { ChoiceField } from '../fields/ChoiceField.js';
import { CollectionField } from '../fields/CollectionField.js';
import { ImageField } from '../fields/ImageField.js';
import type { ImagePlace } from '../fields/ImagePlace.js';
import { SwitchField } from '../fields/SwitchField.js';
import { TargetField } from '../fields/TargetField.js';
import { TargetListField } from '../fields/TargetListField.js';
import { TextField } from '../fields/TextField.js';

// #endregion

export const kicker = () => new TextField({ label: 'Small line above', maxLength: 60 });
export const title = (value: string) => new TextField({ label: 'Heading', maxLength: 120, value });
export const lead = (value: string, label = 'Text below', maxLength = 240) => new TextField({ label, maxLength, multiline: true, value });
export const longText = (value: string) => new TextField({ label: 'Text', maxLength: 3000, multiline: true, value });
export const toggle = (label: string, value: boolean, hint?: string) => new SwitchField({ label, value, hint });
export const image = (value: string, place: ImagePlace, label = 'Image') => new ImageField({ label, value, place });
export const actionLabel = (label: string, value = '') => new TextField({ label, maxLength: 40, value, hint: 'Without text, no button appears.' });
export const actionTarget = (value: string, label = 'Button target') => new TargetField({ label, value });

export const tone = () =>
    new ChoiceField({
        label: 'Background',
        compact: true,
        options: [
            { value: 'auto', label: 'As in the design' },
            { value: 'plain', label: 'No color' },
            { value: 'soft', label: 'Base tone' },
            { value: 'tint', label: 'Main color, very soft' },
            { value: 'main', label: 'Main color' },
        ],
        value: 'auto',
    });

export const count = <TValue extends string>(value: NoInfer<TValue>, ...values: TValue[]) =>
    new ChoiceField({ label: 'Number', options: values.map((entry) => ({ value: entry, label: entry })), value });

export const questions = (value: { question: string; answer: string }[], optional = false) =>
    new CollectionField({
        optional,
        label: 'Questions',
        addLabel: 'Add question',
        limit: 20,
        fields: {
            question: new TextField({ label: 'Question', maxLength: 160 }),
            answer: new TextField({ label: 'Answer', maxLength: 1000, multiline: true }),
        },
        value,
    });

export const linkGroups = (options: { label: string; addLabel: string; limit: number; property: string; equals: string }) =>
    new CollectionField({
        label: options.label,
        addLabel: options.addLabel,
        limit: options.limit,
        optional: true,
        requires: { property: options.property, equals: options.equals },
        fields: {
            name: new TextField({ label: 'Name', maxLength: 30 }),
            links: new TargetListField({ label: 'Entries' }),
        },
    });

export const starterQuestions = [
    {
        question: 'Do I need a chimney?',
        answer: 'For a wood stove, yes. An outside chimney can often be added later. We are happy to check what is possible at your home.',
    },
    {
        question: 'How long until the first fire?',
        answer: 'That depends on the stove and the connection. After our visit we will give you a time frame.',
    },
    { question: 'Do you take my old stove away?', answer: 'Just ask us. We list the removal as a separate item in the quote.' },
    {
        question: 'How much heat output do I need?',
        answer: 'That depends on the size and insulation of your room. We work it out for you.',
    },
];
