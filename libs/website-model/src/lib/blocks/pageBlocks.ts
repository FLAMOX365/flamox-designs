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
        name: 'Heading',
        description: 'Title of the product list.',
        icon: 'typography',
        placement: 'fixed',
        fields: { kicker: kicker(), title: title('Our stoves'), lead: lead('All models we deliver, install and service.') },
    }),
    listingSearch: new BlockDefinition({
        name: 'Search',
        description: 'Search by name, brand or type.',
        icon: 'search',
        placement: 'fixed',
        fields: { placeholder: new TextField({ label: 'Text in the search field', maxLength: 60, value: 'Search for a model or brand' }) },
    }),
    listingCategories: new BlockDefinition({
        name: 'Categories',
        description: 'Selection by type.',
        icon: 'table',
        placement: 'fixed',
        fields: { image: toggle('With image', true), picked: new ReferenceField({ label: 'Categories', source: 'categories', initial: 4 }) },
    }),
    listingFilter: new BlockDefinition({
        name: 'Filters',
        description: 'Which filters visitors see.',
        icon: 'filter',
        placement: 'fixed',
        fields: {
            picked: new SelectionField({
                label: 'Visible filters',
                hint: 'What visitors can choose appears only after a search or a filter: at most eight filters that suit many of the products found.',
                optional: true,
                options: [
                    { value: 'category', label: 'Type' },
                    { value: 'manufacturer', label: 'Brand' },
                    { value: 'series', label: 'Series' },
                    { value: 'power', label: 'Heat output' },
                    { value: 'width', label: 'Width' },
                    { value: 'height', label: 'Height' },
                    { value: 'depth', label: 'Depth' },
                    { value: 'price', label: 'Price' },
                    { value: 'flue', label: 'Flue pipe' },
                    { value: 'glass', label: 'Glass window' },
                    { value: 'energy', label: 'Energy class' },
                    { value: 'feature', label: 'Features' },
                    { value: 'site', label: 'On display in' },
                    { value: 'choices', label: 'Everything you can choose, such as the color' },
                ],
            }),
            perRow: new ChoiceField({
                label: 'Filters per row',
                compact: true,
                options: [
                    { value: 'auto', label: 'Automatic' },
                    { value: '2', label: '2' },
                    { value: '3', label: '3' },
                    { value: '4', label: '4' },
                    { value: '5', label: '5' },
                    { value: '6', label: '6' },
                ],
                value: 'auto',
                hint: 'On small screens, fewer filters stand in a row.',
                requires: { ignoredBy: ['split', 'article', 'compact'], reason: 'In this design, the filters stand one below the other beside the stoves.' },
            }),
        },
    }),
    listingResults: new BlockDefinition({
        name: 'Product cards',
        description: 'What each card shows.',
        icon: 'flame',
        placement: 'fixed',
        fields: {
            facts: toggle('Show output and dimensions', true),
            energyLabel: toggle('Show energy label', true),
            compare: new SwitchField({ label: 'Offer comparing', value: true, requires: { page: 'finder' } }),
            sort: new ChoiceField({
                label: 'Starting order',
                compact: true,
                options: [
                    { value: 'new', label: 'Newest first' },
                    { value: 'name', label: 'By name' },
                    { value: 'power', label: 'By output' },
                    { value: 'price', label: 'By price' },
                ],
                value: 'new',
            }),
        },
    }),
    /* Product page */
    productMedia: new BlockDefinition({
        name: 'Images',
        description: 'Images from the catalog.',
        icon: 'image',
        placement: 'fixed',
        fields: { room: toggle('Show image in the room', true) },
    }),
    productPrice: new BlockDefinition({
        name: 'Price and enquiry',
        description: 'Price from the catalog and the enquiry button.',
        icon: 'money',
        placement: 'fixed',
        fields: {
            actionLabel: new TextField({ label: 'Button text', maxLength: 40, value: 'Request a quote' }),
            note: new TextField({
                label: 'Note about the price',
                maxLength: 120,
                value: 'Stove without accessories and installation',
                requires: { prices: true },
            }),
        },
    }),
    productOptions: new BlockDefinition({
        name: 'Configurator',
        description: 'Choose the version and extras.',
        icon: 'brush',
        placement: 'fixed',
        fields: { title: title('Put your stove together') },
    }),
    productData: new BlockDefinition({
        name: 'Technical data',
        description: 'Values from the catalog.',
        icon: 'listBar',
        placement: 'fixed',
        fields: {
            title: title('Technical data'),
            picked: new SelectionField({
                label: 'Visible values',
                options: [
                    { value: 'manufacturer', label: 'Brand' },
                    { value: 'series', label: 'Series' },
                    { value: 'power', label: 'Heat output' },
                    { value: 'efficiency', label: 'Efficiency' },
                    { value: 'size', label: 'Dimensions' },
                    { value: 'weight', label: 'Weight' },
                    { value: 'flue', label: 'Flue pipe' },
                    { value: 'glass', label: 'Glass window' },
                    { value: 'firebox', label: 'Combustion chamber' },
                    { value: 'features', label: 'Features' },
                ],
            }),
        },
    }),
    energyLabel: new BlockDefinition({
        name: 'Energy label',
        description: 'Label and data sheet.',
        icon: 'leaf',
        placement: 'fixed',
        fields: {},
    }),
    productDocuments: new BlockDefinition({
        name: 'Documents',
        description: 'Manuals and data sheets to download.',
        icon: 'documentArrowDown',
        placement: 'fixed',
        fields: { title: title('Documents') },
    }),
    productVideo: new BlockDefinition({
        name: 'Video',
        description: 'Video of the model, if there is one.',
        icon: 'play',
        placement: 'fixed',
        fields: { title: title('What the fire looks like') },
    }),
    productLocations: new BlockDefinition({
        name: 'On display here',
        description: 'Locations where the stove is on display.',
        icon: 'buildingRetail',
        placement: 'fixed',
        fields: { title: title('Where you can see it') },
    }),
    productQuestions: new BlockDefinition({
        name: 'Advice and questions',
        description: 'Your advice on the product and questions about it. The questions here appear with every product.',
        icon: 'chatQuestion',
        placement: 'fixed',
        fields: { title: title('Questions about this stove'), questions: questions(starterQuestions.slice(0, 2), true) },
    }),
    similarProducts: new BlockDefinition({
        name: 'Similar models',
        description: 'Suggestions with a similar type and output.',
        icon: 'flame',
        placement: 'fixed',
        fields: { title: title('These might fit too'), count: count('3', '2', '3', '4') },
    }),
    /* Finder */
    productComparison: new BlockDefinition({
        name: 'Comparison',
        description: 'Up to three stoves side by side.',
        icon: 'arrowBounce',
        placement: 'fixed',
        fields: { title: title('Compare stoves') },
    }),
    wishlist: new BlockDefinition({
        name: 'Wish list',
        description: "Saved stoves, kept in the visitor's browser.",
        icon: 'bookmark',
        placement: 'fixed',
        fields: { title: title('Your wish list') },
    }),
    /* Exhibition */
    exhibitionIntro: new BlockDefinition({
        name: 'Introduction',
        description: 'Title and image of the showroom.',
        icon: 'typography',
        placement: 'fixed',
        fields: {
            kicker: kicker(),
            title: title('Our exhibition'),
            lead: lead('Give us a quick call if you want to see a certain stove burning.'),
            image: image('starter:exhibition', 'pageHead'),
        },
    }),
    exhibitionList: new BlockDefinition({
        name: 'Display pieces',
        description: 'Which stoves are where.',
        icon: 'buildingRetail',
        placement: 'fixed',
        fields: {
            picked: new ReferenceField({ label: 'Locations', source: 'sites' }),
            group: new ChoiceField({
                label: 'Sort by',
                options: [
                    { value: 'site', label: 'Location' },
                    { value: 'category', label: 'Type' },
                ],
                value: 'site',
            }),
            until: toggle('Show period', true),
        },
    }),
    /* Sites */
    sitesIntro: new BlockDefinition({
        name: 'Introduction',
        description: 'Title of the overview.',
        icon: 'typography',
        placement: 'fixed',
        fields: {
            kicker: kicker(),
            title: title('Our locations'),
            lead: lead('Enter your postcode and we show you the nearest studio.'),
        },
    }),
    siteFinder: new BlockDefinition({
        name: 'Nearest studio',
        description: 'Search by postcode and map.',
        icon: 'map',
        placement: 'fixed',
        fields: { map: toggle('Show map', true, 'The map comes from OpenFreeMap. Mention the service in your privacy policy.') },
    }),
    siteIntro: new BlockDefinition({
        name: 'Presentation',
        description: 'Name, address and text of the location.',
        icon: 'textParagraph',
        placement: 'fixed',
        fields: {
            kicker: kicker(),
            lead: lead('Come by and get advice.', 'Text', 600),
            image: image('starter:exhibition', 'pageHead'),
        },
    }),
    siteHours: new BlockDefinition({
        name: 'Opening hours',
        description: 'Come from the location details.',
        icon: 'clock',
        placement: 'fixed',
        fields: { title: title('Opening hours') },
    }),
    siteGallery: new BlockDefinition({
        name: 'Gallery',
        description: 'Images of the location.',
        icon: 'image',
        placement: 'fixed',
        fields: {
            images: new ImageListField({
                label: 'Images',
                place: 'gallery',
                hint: 'A location’s own pictures replace these.',
                value: ['starter:exhibition', 'starter:loft', 'starter:country-house'],
                optional: true,
            }),
        },
    }),
    siteContact: new BlockDefinition({
        name: 'Contact person',
        description: 'Who advises you here.',
        icon: 'person',
        placement: 'fixed',
        fields: { title: title('Your contact person') },
    }),
    siteExhibition: new BlockDefinition({
        name: 'Showroom at this location',
        description: 'Stoves on display here.',
        icon: 'buildingRetail',
        placement: 'fixed',
        fields: { title: title('Stoves you can see here'), count: count('6', '3', '6', '12') },
    }),
    siteProjects: new BlockDefinition({
        name: 'Projects from this location',
        description: 'Customer projects carried out by this location.',
        icon: 'image',
        placement: 'fixed',
        fields: { title: title('Installed from here'), count: count('3', '3', '6') },
    }),
    siteArea: new BlockDefinition({
        name: 'Service area',
        description: 'Towns where you install.',
        icon: 'location',
        placement: 'fixed',
        fields: {
            title: title('Where we install'),
            map: toggle('Show map', true, 'The map comes from OpenFreeMap. Mention the service in your privacy policy.'),
        },
    }),
    /* Single records and legal texts */
    projectDetails: new BlockDefinition({
        name: 'Project',
        description: 'Images, text and the installed stove.',
        icon: 'image',
        placement: 'fixed',
        fields: { product: toggle('Show installed stove', true), place: toggle('Show town', true) },
    }),
    postDetails: new BlockDefinition({
        name: 'Article',
        description: 'Article with date and topic.',
        icon: 'book',
        placement: 'fixed',
        fields: { date: toggle('Show date', true), more: toggle('Show more articles', true) },
    }),
    contactWays: new BlockDefinition({
        name: 'Ways to get in touch',
        description: 'Phone, email and booking link.',
        icon: 'call',
        placement: 'fixed',
        fields: {
            kicker: kicker(),
            title: title('How to reach us'),
            lead: lead('Choose what suits you best.'),
            picked: new SelectionField({
                label: 'Show',
                options: [
                    { value: 'phone', label: 'Phone' },
                    { value: 'email', label: 'Email' },
                    { value: 'booking', label: 'Make an appointment' },
                ],
            }),
        },
    }),
    imprint: new BlockDefinition({
        name: 'Legal notice',
        description: 'Required details from your company details.',
        icon: 'document',
        placement: 'fixed',
        requiresText: ['text'],
        fields: {
            text: new TextField({ label: 'Legal notice', maxLength: 60_000, multiline: true, hint: 'Check the details before you publish.' }),
        },
    }),
    privacy: new BlockDefinition({
        name: 'Privacy',
        description: 'Your privacy policy.',
        icon: 'shieldLock',
        placement: 'fixed',
        requiresText: ['text'],
        fields: { text: new TextField({ label: 'Privacy text', maxLength: 60_000, multiline: true }) },
    }),
} as const;
