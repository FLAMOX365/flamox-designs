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
        name: 'Notice bar',
        description: 'Short message at the very top, for example for company holidays.',
        icon: 'speaker',
        placement: 'global',
        requiresText: ['title'],
        fields: {
            title: new TextField({ label: 'Message', maxLength: 120 }),
            actionLabel: new TextField({ label: 'Link text', maxLength: 40, hint: 'Without text, no link appears.' }),
            actionTarget: actionTarget('contact', 'Link target'),
            from: new DateField({ label: 'Show from' }),
            until: new DateField({
                label: 'Show until',
                hint: "The bar isn't visible before or after. In the designer you still see it as long as it's selected.",
            }),
        },
    }),
    header: new BlockDefinition({
        name: 'Header',
        description: 'Logo, menu and the most important button.',
        icon: 'windowPointer',
        placement: 'global',
        fields: {
            logo: new ChoiceField({
                label: 'Logo',
                options: [
                    { value: 'both', label: 'Symbol and name' },
                    { value: 'name', label: 'Name only' },
                    { value: 'sign', label: 'Symbol only' },
                    { value: 'plate', label: 'Sign' },
                ],
                value: 'both',
            }),
            actionLabel: actionLabel('Button text', 'Make an appointment'),
            actionTarget: actionTarget('booking'),
            search: new SwitchField({ label: 'Show search', value: true, requires: { page: 'products' } }),
            wishlist: new SwitchField({ label: 'Show wish list', value: true, requires: { page: 'finder' } }),
            phone: toggle('Show phone number', false, 'On phones, a handset icon appears where the search would be.'),
            sticky: toggle('Keep at the top when scrolling', true),
            breadcrumbs: toggle('Show path to the page', false, 'For example: Home / Locations / Seedorf.'),
            menu: new ChoiceField({
                label: 'Menu',
                options: [
                    { value: 'pages', label: 'All pages', description: 'Every page has its own entry in the menu.' },
                    { value: 'groups', label: 'With submenus', description: 'You group pages under names of your own.' },
                ],
                value: 'pages',
            }),
            groups: linkGroups({
                label: 'Submenus',
                addLabel: 'Add submenu',
                limit: 7,
                property: 'menu',
                equals: 'groups',
            }),
        },
    }),
    footer: new BlockDefinition({
        name: 'Footer',
        description: 'Contact, opening hours and legal info at the end of every page.',
        icon: 'rectangle',
        placement: 'global',
        fields: {
            lead: lead('Stoves and fireplaces to touch and try. Advice, installation and service from one source.', 'Briefly about you'),
            hours: toggle('Show opening hours', true),
            awards: toggle('Show awards', true),
            nearby: toggle('Show nearby towns', false),
            social: toggle('Show social networks', false, 'The addresses come from your company details.'),
            columns: new ChoiceField({
                label: 'Links',
                options: [
                    { value: 'auto', label: 'Automatic', description: 'Menu and locations are added on their own.' },
                    { value: 'own', label: 'Your own columns', description: 'You set the menu and locations yourself.' },
                ],
                value: 'auto',
            }),
            sites: new SwitchField({ label: 'Show all locations', value: true, requires: { property: 'columns', equals: 'auto' } }),
            menu: new SwitchField({
                label: 'Repeat menu',
                value: true,
                requires: { property: 'columns', equals: 'auto' },
            }),
            groups: linkGroups({
                label: 'Your own columns',
                addLabel: 'Add column',
                limit: 4,
                property: 'columns',
                equals: 'own',
            }),
        },
    }),
    consent: new BlockDefinition({
        name: 'Consent',
        description: 'Asks visitors before anything is measured.',
        icon: 'shieldCheck',
        placement: 'global',
        fields: {
            measure: toggle('Measure visits', false, "As soon as you measure, the consent prompt appears. You can't turn it off then."),
            advertising: new SwitchField({
                label: 'Measure ads',
                hint: 'Visitors can decline this separately.',
                requires: { property: 'measure' },
            }),
            title: new TextField({ label: 'Heading', maxLength: 80, value: 'May we count your visit?', requires: { property: 'measure' } }),
            lead: new TextField({
                label: 'Text',
                maxLength: 400,
                multiline: true,
                value: 'We would like to know which pages help you. We need your consent for that. Everything works just as well without it.',
                requires: { property: 'measure' },
            }),
        },
    }),
} as const;
