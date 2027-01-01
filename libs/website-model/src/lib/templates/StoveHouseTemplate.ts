// #region Imports

import { tableRow } from '../fields/TableRowsField.js';
import type { IBlock, IPage } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

const projectPages = ['planung', 'service', 'ofentausch', 'schornstein'];

export class StoveHouseTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'stove-house';
    public readonly name = 'Stove house';
    public readonly description = 'Studios, testimonials, process, types and questions, with alternating calm color areas.';

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                kicker: 'Stoves and fireplaces',
                title: 'More warmth for your home.',
                accent: 'From the idea to the installation.',
                lead: 'See stoves up close in our studios. Then we plan together what fits your room.',
                image: 'starter:exhibition',
                actionLabel: 'Make an appointment',
                actionTarget: 'booking',
                secondActionLabel: 'Call',
                secondActionTarget: 'phone',
                moreLabel: 'View all stoves',
                moreTarget: 'products',
                imageNote: 'To the exhibition',
                quickFacts: false,
            }),
            builder.block('sites', {
                kicker: 'Our studios',
                title: 'Where you can come by',
                lead: 'Just come by, or make an appointment if you want to plan in peace.',
                person: true,
                area: true,
                booking: true,
                hoursLinkLabel: 'All ways to contact us',
            }),
            builder.block('reviews', {
                kicker: 'Customer reviews',
                title: 'How it was for others',
                average: false,
                source: true,
                actionLabel: 'View installed stoves',
            }),
            builder.block('process', {
                kicker: 'The way to your stove',
                title: 'Four steps to your first fire',
                lead: '',
                actionLabel: 'Make an appointment',
                secondActionLabel: 'To installation and service',
            }),
            builder.block('categories', {
                kicker: 'Types',
                title: 'Stoves and fireplaces at a glance',
                lead: 'Wood, pellets or electricity: choose what you want to heat with.',
                picked: builder.first('categories', 6),
                links: ['exhibition', 'contact'],
                actionLabel: 'View all stoves',
                secondActionLabel: 'Start the stove finder',
            }),
            builder.block('questions', {
                kicker: 'Good to know',
                actionLabel: 'Make an appointment',
                secondActionLabel: 'Find a studio',
            }),
        ];
    }

    protected override globals(builder: WebsiteBuilder): GlobalAdjustments {
        const sites = builder.first('sites', 6).map((id) => `site:${id}`);
        const categories = builder.first('categories', 8).map((id) => `category:${id}`);
        return {
            header: {
                breadcrumbs: true,
                menu: 'groups',
                groups: [
                    { name: 'Stoves and fireplaces', links: ['products', ...categories] },
                    { name: 'Services', links: projectPages },
                    { name: 'Exhibitions', links: ['sites', 'exhibition', ...sites] },
                    { name: 'Inspiration', links: ['projects', 'guide', 'finder'] },
                    { name: 'About us', links: ['team', 'partner', 'contact', 'fragen'] },
                ],
            },
            footer: {
                hours: true,
                awards: false,
                nearby: true,
                social: true,
                columns: 'own',
                groups: [
                    { name: 'Discover', links: ['products', 'exhibition', 'finder', 'projects', 'guide'] },
                    { name: 'Your project', links: projectPages },
                    { name: 'Here for you', links: ['partner', ...sites, 'contact', 'booking', 'fragen'] },
                ],
            },
        };
    }

    protected override pages(builder: WebsiteBuilder): readonly IPage[] {
        const pages = super.pages(builder);
        const contact = pages.findIndex((page) => page.id === 'contact');
        return [...pages.slice(0, contact), ...this.additionalPages(builder), ...pages.slice(contact)];
    }

    private additionalPages(builder: WebsiteBuilder): readonly IPage[] {
        const opening = (kicker: string, title: string, lead: string, image: string) =>
            builder.block('hero', {
                kicker,
                title,
                lead,
                image: `starter:${image}`,
                actionLabel: 'Make an appointment',
                actionTarget: 'booking',
                secondActionLabel: 'Call',
                secondActionTarget: 'phone',
                quickFacts: false,
            });
        return [
            builder.freePage({
                id: 'planung',
                name: 'Advice and planning',
                slug: 'planning',
                description: 'Advice in our studio or at your home.',
                blocks: [
                    opening('Services', 'Plan first, then buy', 'We look at the room, the chimney and the heat you need before you decide.', 'plan'),
                    builder.block('text', {
                        title: 'What we work out together',
                        lead: 'How big is the room? Where can the stove go? Which connection fits?\n\nThen you get a quote with the stove, accessories and installation.',
                    }),
                    builder.block('process'),
                    builder.block('enquiry', { forms: ['offer'] }),
                ],
            }),
            builder.freePage({
                id: 'ofentausch',
                name: 'Stove replacement',
                slug: 'stove-replacement',
                description: 'Replace an old stove with a new one.',
                blocks: [
                    opening('Services', 'Old stove out, new one in', 'We remove and dispose of the old stove and connect the new one.', 'day'),
                    builder.block('comparisonTable', {
                        title: 'What is included?',
                        columns: [
                            { id: 'first', name: 'Just the stove' },
                            { id: 'second', name: 'With a chimney' },
                        ],
                        rows: [
                            tableRow('Remove the old stove', 'Yes', 'Yes'),
                            tableRow('Connect the new stove', 'Yes', 'Yes'),
                            tableRow('Renew the chimney', 'No', 'Yes'),
                            tableRow('Attend the inspection', 'On request', 'Yes'),
                        ],
                    }),
                    builder.block('costCalculator'),
                    builder.block('questions'),
                ],
            }),
            builder.freePage({
                id: 'schornstein',
                name: 'Chimney',
                slug: 'chimney',
                description: 'A new chimney or a renovation.',
                blocks: [
                    opening('Services', 'The right chimney', 'Stainless steel outside or in the shaft inside. We tell you what is possible.', 'building'),
                    builder.block('services', { title: 'What we do for you', lead: '', look: 'image', picked: builder.first('services', 3) }),
                    builder.block('enquiry', { forms: ['offer'] }),
                ],
            }),
            builder.freePage({
                id: 'fragen',
                name: 'Frequently asked questions',
                slug: 'questions',
                description: 'Answers about buying and installing.',
                blocks: [
                    opening('Good to know', 'Questions and answers', 'Your question is not here? Just give us a call.', 'flame'),
                    builder.block('questions', { title: 'Buying and installing' }),
                ],
            }),
            builder.freePage({
                id: 'partner',
                name: 'For trade partners',
                slug: 'partners',
                description: 'Working with architects and developers.',
                blocks: [
                    opening('Working together', 'Building together', 'Architects and developers have their own contact persons with us.', 'new-building'),
                    builder.block('team', { title: 'Your contact persons', lead: '' }),
                    builder.block('enquiry', { forms: ['general'] }),
                ],
            }),
        ];
    }

    // #endregion
}
