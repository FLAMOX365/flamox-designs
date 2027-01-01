// #region Imports

import { ChoiceField } from '../fields/ChoiceField.js';
import { CollectionField } from '../fields/CollectionField.js';
import { ImageField } from '../fields/ImageField.js';
import { ImageListField } from '../fields/ImageListField.js';
import { NumberField } from '../fields/NumberField.js';
import { RecordImagesField } from '../fields/RecordImagesField.js';
import { ReferenceField } from '../fields/ReferenceField.js';
import { SelectionField } from '../fields/SelectionField.js';
import { SwitchField } from '../fields/SwitchField.js';
import { TableColumnsField } from '../fields/TableColumnsField.js';
import { tableRow, TableRowsField } from '../fields/TableRowsField.js';
import { TargetField } from '../fields/TargetField.js';
import { TargetListField } from '../fields/TargetListField.js';
import { TextField } from '../fields/TextField.js';
import { VideoField } from '../fields/VideoField.js';
import { BlockDefinition } from './BlockDefinition.js';
import { actionLabel, actionTarget, count, image, kicker, lead, longText, questions, starterQuestions, title, toggle, tone } from './commonFields.js';

// #endregion

const withImage = { property: 'background', equals: 'image' } as const;

/** Until version 0.1.20 a table always had two columns, each with a setting of its own. */
const withTableColumns = (properties: Readonly<Record<string, unknown>>) => {
    const { firstColumn, secondColumn, ...others } = properties;
    if ('columns' in properties || firstColumn === undefined || secondColumn === undefined) return properties;
    const columns = [
        { id: 'first', name: firstColumn },
        { id: 'second', name: secondColumn },
    ];
    return { ...others, columns };
};

/** Blocks for the home page and for free pages. */
export const freeBlocks = {
    hero: new BlockDefinition({
        name: 'Header image',
        description: 'Big heading with an image and up to two buttons.',
        icon: 'image',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Find the stove that suits you'),
            accent: new TextField({ label: 'Second line, italic', maxLength: 80 }),
            lead: lead('See stoves up close, many of them with a fire burning. We advise you, install and service.', 'Subheading'),
            background: new ChoiceField({
                label: 'Background',
                options: [
                    { value: 'image', label: 'Image' },
                    { value: 'color', label: 'Color' },
                    { value: 'gradient', label: 'Gradient' },
                ],
                value: 'image',
            }),
            image: new ImageField({ label: 'Image', value: 'starter:evening', place: 'hero', requires: withImage }),
            actionLabel: actionLabel('First button', 'View stoves'),
            actionTarget: actionTarget('products'),
            secondActionLabel: actionLabel('Second button', 'Make an appointment'),
            secondActionTarget: actionTarget('booking'),
            moreLabel: new TextField({ label: 'Link below the buttons', maxLength: 60 }),
            moreTarget: actionTarget('products', 'Link target'),
            imageNote: new TextField({ label: 'Sign on the image', maxLength: 40, requires: withImage }),
            imageNoteTarget: new TargetField({ label: 'Sign target', value: 'exhibition', requires: withImage }),
            quickFacts: toggle('Show quick info', true, 'Opening hours, phone and next appointment.'),
        },
    }),
    introduction: new BlockDefinition({
        name: 'Presentation',
        description: 'Who you are, with an image.',
        icon: 'textParagraph',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('With us, everything is about fire'),
            lead: longText('Tell people how it all started and who is on your team today.\n\nWhat do you do differently? A few honest sentences are enough.'),
            image: image('starter:building', 'introduction'),
            side: new ChoiceField({
                label: 'Image position',
                options: [
                    { value: 'left', label: 'Left' },
                    { value: 'right', label: 'Right' },
                ],
                value: 'left',
                hint: 'On phones, the image is always above the text.',
                requires: { ignoredBy: ['focus'], reason: 'In the “Focus” design, the image is always above the text.' },
            }),
            actionLabel: actionLabel('Button text', 'Meet the team'),
            actionTarget: actionTarget('team'),
            tone: tone(),
        },
    }),
    services: new BlockDefinition({
        name: 'Services',
        description: 'What you do, with an icon or image.',
        icon: 'hammer',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('From the idea to the fire'),
            lead: lead('You have one contact person for everything.'),
            look: new ChoiceField({
                label: 'Display style',
                options: [
                    { value: 'icon', label: 'Icons' },
                    { value: 'image', label: 'Images' },
                ],
                value: 'icon',
            }),
            picked: new ReferenceField({ label: 'Services', source: 'services' }),
            tone: tone(),
        },
    }),
    process: new BlockDefinition({
        name: 'How it works',
        description: 'Step by step to the finished stove.',
        icon: 'processDiagram',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('How it works'),
            lead: lead('From your first visit to your first fire.'),
            steps: new CollectionField({
                label: 'Steps',
                addLabel: 'Add step',
                limit: 8,
                fields: {
                    name: new TextField({ label: 'Title', maxLength: 80 }),
                    text: new TextField({ label: 'Text', maxLength: 400, multiline: true }),
                },
                value: [
                    { name: 'Getting to know you', text: 'You visit us or send us a photo of your room.' },
                    { name: 'Measuring at your home', text: 'We check the location, the chimney and the distances.' },
                    { name: 'Quote', text: 'You get a quote with everything it takes.' },
                    { name: 'Installation', text: 'We install your stove and light the first fire with you.' },
                ],
            }),
            actionLabel: actionLabel('First button'),
            actionTarget: actionTarget('booking'),
            secondActionLabel: actionLabel('Second button'),
            secondActionTarget: actionTarget('service'),
            tone: tone(),
        },
    }),
    products: new BlockDefinition({
        name: 'Stoves',
        description: 'Products from your catalog: selected ones, new ones or all of a type, brand or series.',
        icon: 'flame',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Stoves you can touch and try here'),
            lead: lead('A selection from our exhibition.'),
            source: new ChoiceField({
                label: 'Which stoves',
                options: [
                    { value: 'picked', label: 'Choose yourself' },
                    { value: 'new', label: 'The newest' },
                    { value: 'category', label: 'All of one type' },
                    { value: 'manufacturer', label: 'All of one brand' },
                    { value: 'series', label: 'All of one series' },
                ],
                value: 'picked',
            }),
            picked: new ReferenceField({
                label: 'Selection',
                source: 'products',
                initial: 6,
                needsChoice: true,
                requires: { property: 'source', equals: 'picked' },
            }),
            category: new ReferenceField({
                label: 'Type',
                source: 'categories',
                initial: 1,
                needsChoice: true,
                requires: { property: 'source', equals: 'category' },
            }),
            manufacturer: new ReferenceField({
                label: 'Brand',
                source: 'manufacturers',
                initial: 1,
                needsChoice: true,
                requires: { property: 'source', equals: 'manufacturer' },
            }),
            series: new ReferenceField({
                label: 'Series',
                source: 'series',
                initial: 1,
                needsChoice: true,
                requires: { property: 'source', equals: 'series' },
            }),
            count: new ChoiceField({
                label: 'Number',
                options: [
                    { value: '3', label: '3' },
                    { value: '4', label: '4' },
                    { value: '6', label: '6' },
                    { value: '8', label: '8' },
                ],
                value: '4',
                requires: { property: 'source', equals: 'new' },
            }),
            actionLabel: actionLabel('Button text', 'View all stoves'),
            actionTarget: actionTarget('products'),
            tone: tone(),
        },
    }),
    categories: new BlockDefinition({
        name: 'Categories',
        description: 'Jump straight in by type.',
        icon: 'table',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('What are you looking for?'),
            lead: lead(''),
            picked: new ReferenceField({ label: 'Categories', source: 'categories', initial: 4 }),
            links: new TargetListField({ label: 'More links below' }),
            actionLabel: actionLabel('First button'),
            actionTarget: actionTarget('products'),
            secondActionLabel: actionLabel('Second button'),
            secondActionTarget: actionTarget('finder'),
            tone: tone(),
        },
    }),
    manufacturers: new BlockDefinition({
        name: 'Brands',
        description: 'Manufacturers you carry.',
        icon: 'verified',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Brands we carry'),
            picked: new ReferenceField({ label: 'Brands', source: 'manufacturers' }),
            tone: tone(),
        },
    }),
    projects: new BlockDefinition({
        name: 'Customer projects',
        description: 'Installed stoves with photos.',
        icon: 'image',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title("Installed at our customers' homes"),
            lead: lead('This is what our stoves look like in real homes.'),
            picked: new ReferenceField({ label: 'Projects', source: 'projects' }),
            actionLabel: actionLabel('Button text', 'All projects'),
            actionTarget: actionTarget('projects'),
            tone: tone(),
        },
    }),
    reviews: new BlockDefinition({
        name: 'Testimonials',
        description: 'Reviews from your customers.',
        icon: 'chatMultiple',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('What our customers say'),
            lead: lead(''),
            average: toggle('Show average', true),
            source: toggle('Show source', false),
            count: count('3', '1', '2', '3', '4'),
            actionLabel: actionLabel('Button text'),
            actionTarget: actionTarget('projects'),
            tone: tone(),
        },
    }),
    awards: new BlockDefinition({
        name: 'Awards',
        description: 'Master craftsman certificate, association and seals.',
        icon: 'medal',
        placement: 'free',
        fields: { kicker: kicker(), title: title('What you can rely on'), tone: tone() },
    }),
    sites: new BlockDefinition({
        name: 'Locations',
        description: 'Addresses and opening hours.',
        icon: 'location',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Come by'),
            lead: lead('This is where you find us.'),
            picked: new ReferenceField({ label: 'Locations', source: 'sites' }),
            images: new RecordImagesField({
                place: 'site',
                label: 'Images of the locations',
                hint: 'Applies only to this section. Without an own choice, the main image of the location appears.',
                source: 'sites',
                picked: 'picked',
            }),
            hours: toggle('Show opening hours', true),
            person: toggle('Show contact person', false),
            area: toggle('Show nearby towns', false),
            booking: toggle('Show appointment button', false),
            hoursLinkLabel: new TextField({ label: 'Link below the opening hours', maxLength: 40, hint: 'Without text, no link appears.' }),
            hoursLinkTarget: actionTarget('contact', 'Link target'),
            tone: tone(),
        },
    }),
    questions: new BlockDefinition({
        name: 'Questions',
        description: 'Frequently asked questions that open on click.',
        icon: 'chatQuestion',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Frequently asked questions'),
            questions: questions(starterQuestions),
            actionLabel: actionLabel('First button'),
            actionTarget: actionTarget('booking'),
            secondActionLabel: actionLabel('Second button'),
            secondActionTarget: actionTarget('sites'),
            tone: tone(),
        },
    }),
    callToAction: new BlockDefinition({
        name: 'Contact prompt',
        description: 'Eye-catching ending with a button.',
        icon: 'call',
        placement: 'free',
        fields: {
            title: title("Let's talk about your stove"),
            lead: lead('Feel free to bring photos and measurements of your room.'),
            image: image('starter:flame', 'callToAction'),
            actionLabel: actionLabel('First button', 'Make an appointment'),
            actionTarget: actionTarget('booking'),
            secondActionLabel: actionLabel('Second button', 'Call'),
            secondActionTarget: actionTarget('phone'),
        },
    }),
    text: new BlockDefinition({
        name: 'Text',
        description: 'Free text with a heading.',
        icon: 'typography',
        placement: 'free',
        requiresText: ['title', 'lead'],
        fields: {
            kicker: kicker(),
            title: title('What happens during installation'),
            lead: longText(
                'First we protect the floor and furniture and prepare the connection.\n\nThen we set up the stove, connect it and light the first fire together with you.',
            ),
            tone: tone(),
        },
    }),
    comparisonTable: new BlockDefinition({
        name: 'Table',
        description: 'Compare services or packages.',
        icon: 'table',
        placement: 'free',
        upgrade: withTableColumns,
        fields: {
            kicker: kicker(),
            title: title('Which service plan fits?'),
            look: new ChoiceField({
                label: 'Look',
                options: [
                    { value: 'framed', label: 'With frame' },
                    { value: 'open', label: 'Without frame' },
                    { value: 'text', label: 'Just text', description: 'No frame, no lines and no shading.' },
                ],
                value: 'framed',
            }),
            lines: new ChoiceField({
                label: 'Lines',
                compact: true,
                options: [
                    { value: 'rows', label: 'Between the rows' },
                    { value: 'all', label: 'Between rows and columns' },
                    { value: 'none', label: 'No lines' },
                ],
                value: 'rows',
                requires: { property: 'look', equals: ['framed', 'open'] },
            }),
            striped: new SwitchField({ label: 'Shade every other row', requires: { property: 'look', equals: ['framed', 'open'] } }),
            density: new ChoiceField({
                label: 'Row spacing',
                compact: true,
                options: [
                    { value: 'small', label: 'Small' },
                    { value: 'medium', label: 'Medium' },
                    { value: 'large', label: 'Large' },
                ],
                value: 'medium',
            }),
            align: new ChoiceField({
                label: 'Alignment of the columns',
                compact: true,
                options: [
                    { value: 'start', label: 'Left' },
                    { value: 'center', label: 'Centered' },
                    { value: 'end', label: 'Right' },
                ],
                value: 'start',
                hint: 'Applies to all columns after the first one.',
            }),
            header: toggle('Show header row', true),
            nameColumn: new TextField({
                label: 'Heading above the service items',
                maxLength: 40,
                hint: 'Without text, the heading from the texts of your website appears.',
                requires: { property: 'header' },
            }),
            columns: new TableColumnsField({
                label: 'Columns',
                addLabel: 'Add column',
                rows: 'rows',
                value: [
                    { id: 'first', name: 'One time' },
                    { id: 'second', name: 'Every year' },
                ],
            }),
            rows: new TableRowsField({
                label: 'Rows',
                addLabel: 'Add row',
                hint: '“Yes” and “No” appear as symbols.',
                nameLabel: 'Service item',
                limit: 20,
                columns: 'columns',
                value: [
                    tableRow('Check the seals', 'Yes', 'Yes'),
                    tableRow('Clean the glass', 'Yes', 'Yes'),
                    tableRow('Repair the firebricks', 'On request', 'Yes'),
                    tableRow('Clean the flue pipe', 'No', 'Yes'),
                ],
            }),
            tone: tone(),
        },
    }),
    gallery: new BlockDefinition({
        name: 'Gallery',
        description: 'Several images side by side.',
        icon: 'image',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('A look at our rooms'),
            images: new ImageListField({
                place: 'gallery',
                label: 'Images',
                value: ['starter:exhibition', 'starter:day', 'starter:loft', 'starter:country-house', 'starter:new-building'],
            }),
            tone: tone(),
        },
    }),
    video: new BlockDefinition({
        name: 'Video',
        description: 'Only starts when someone clicks it.',
        icon: 'play',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Lighting a fire the right way in two minutes'),
            lead: lead('The glass stays clean and there is hardly any smoke.'),
            videoUrl: new VideoField({ label: 'Link to the video', hint: "From YouTube or Vimeo. Without a link, the section doesn't appear." }),
            image: image('starter:flame', 'video', 'Preview image'),
            tone: tone(),
        },
    }),
    costCalculator: new BlockDefinition({
        name: 'Cost calculator',
        description: 'Visitors estimate the costs themselves.',
        icon: 'chartKpi',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('What will your stove cost, roughly?'),
            lead: lead('Set what you have in mind. The result is a rough estimate.'),
            positions: new CollectionField({
                label: 'Sliders',
                addLabel: 'Add slider',
                limit: 6,
                fields: {
                    name: new TextField({ label: 'Name', maxLength: 60 }),
                    minimum: new NumberField({ label: 'From', minimum: 0, maximum: 100_000, value: 0 }),
                    maximum: new NumberField({ label: 'To', minimum: 0, maximum: 100_000, value: 5000 }),
                    initial: new NumberField({ label: 'At the start', minimum: 0, maximum: 100_000, value: 1000 }),
                },
                value: [
                    { name: 'Stove', minimum: 2000, maximum: 12_000, initial: 4200 },
                    { name: 'Chimney', minimum: 0, maximum: 6000, initial: 1800 },
                    { name: 'Installation and connection', minimum: 500, maximum: 3500, initial: 1350 },
                ],
            }),
            footnote: lead('You get the exact price after an appointment at your home.', 'Note below'),
            tone: tone(),
        },
    }),
    team: new BlockDefinition({
        name: 'Team',
        description: 'People with image and booking link.',
        icon: 'people',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('The people who advise you'),
            lead: lead('Choose who you would like to talk to.', 'Introduction', 600),
            picked: new ReferenceField({ label: 'People', source: 'people' }),
            booking: toggle('Show booking link', true),
            tone: tone(),
        },
    }),
    guide: new BlockDefinition({
        name: 'Guide',
        description: 'Articles with topic and date.',
        icon: 'book',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Good to know'),
            lead: lead('Short answers about wood, stoves and chimneys.'),
            picked: new ReferenceField({ label: 'Articles', source: 'posts' }),
            topics: toggle('Show topics for filtering', true),
            tone: tone(),
        },
    }),
    enquiry: new BlockDefinition({
        name: 'Enquiry',
        description: 'Form for quotes, service or questions.',
        icon: 'mail',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Write to us'),
            lead: lead('We will get back to you as soon as we can.'),
            forms: new SelectionField({
                label: 'Forms',
                options: [
                    { value: 'offer', label: 'Quote' },
                    { value: 'availability', label: 'Availability' },
                    { value: 'service', label: 'Service' },
                    { value: 'general', label: 'General question' },
                ],
            }),
            tone: tone(),
        },
    }),
    productFinder: new BlockDefinition({
        name: 'Stove finder',
        description: 'Four questions lead to suitable stoves.',
        icon: 'lightbulb',
        placement: 'free',
        fields: {
            kicker: kicker(),
            title: title('Which stove suits you?'),
            lead: lead('Answer four short questions and see models that fit.'),
            tone: tone(),
        },
    }),
} as const;
