// #region Imports

import type { IWebsiteSettings } from '../theme/IWebsiteSettings.js';
import type { IBlock, IPage } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

const projectPages = ['planung', 'service', 'ofentausch', 'schornstein'];

export class StoveHouseTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'stove-house';
    public readonly name = 'Ofenhaus';
    public readonly description = 'Studios, Stimmen, Ablauf, Bauarten und Fragen, mit ruhigen Farbflächen im Wechsel.';

    // #endregion

    // #region Properties

    public override get look(): Partial<IWebsiteSettings> {
        return {
            design: 'classic',
            mainColor: '#355641',
            secondColor: '#c7864b',
            headingFont: 'georgia',
            textFont: 'arial',
            ground: 'warm',
            headingColor: 'main',
        };
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                kicker: 'Öfen und Kamine',
                title: 'Mehr Wärme für dein Zuhause.',
                accent: 'Von der Idee bis zum Einbau.',
                lead: 'In unseren Studios siehst du Öfen aus der Nähe. Danach planen wir gemeinsam, was zu deinem Raum passt.',
                image: 'starter:exhibition',
                actionLabel: 'Termin vereinbaren',
                actionTarget: 'booking',
                secondActionLabel: 'Anrufen',
                secondActionTarget: 'phone',
                moreLabel: 'Alle Öfen ansehen',
                moreTarget: 'products',
                imageNote: 'Zur Ausstellung',
                quickFacts: false,
            }),
            builder.block('sites', {
                kicker: 'Unsere Studios',
                title: 'Hier kannst du vorbeikommen',
                lead: 'Schau einfach vorbei oder vereinbare einen Termin, wenn du in Ruhe planen möchtest.',
                person: true,
                area: true,
                booking: true,
                hoursLinkLabel: 'Alle Kontaktwege',
            }),
            builder.block('reviews', {
                kicker: 'Kundenstimmen',
                title: 'So war es bei anderen',
                average: false,
                source: true,
                actionLabel: 'Eingebaute Öfen ansehen',
            }),
            builder.block('process', {
                kicker: 'Der Weg zum Ofen',
                title: 'In vier Schritten zum ersten Feuer',
                lead: '',
                actionLabel: 'Termin vereinbaren',
                secondActionLabel: 'Zu Montage und Service',
            }),
            builder.block('categories', {
                kicker: 'Bauarten',
                title: 'Öfen und Kamine im Überblick',
                lead: 'Holz, Pellets oder Strom: Such dir aus, womit du heizen möchtest.',
                picked: builder.first('categories', 6),
                links: ['exhibition', 'contact'],
                actionLabel: 'Alle Öfen ansehen',
                secondActionLabel: 'Ofenfinder starten',
            }),
            builder.block('questions', {
                kicker: 'Gut zu wissen',
                actionLabel: 'Termin vereinbaren',
                secondActionLabel: 'Studio finden',
            }),
        ];
    }

    protected override globals(builder: WebsiteBuilder): GlobalAdjustments {
        const sites = builder.first('sites', 6).map((id) => `site:${id}`);
        const categories = builder.first('categories', 8).map((id) => `category:${id}`);
        return {
            header: {
                logo: 'plate',
                breadcrumbs: true,
                menu: 'groups',
                groups: [
                    { name: 'Öfen und Kamine', links: ['products', ...categories] },
                    { name: 'Leistungen', links: projectPages },
                    { name: 'Ausstellungen', links: ['sites', 'exhibition', ...sites] },
                    { name: 'Inspiration', links: ['projects', 'guide', 'finder'] },
                    { name: 'Über uns', links: ['team', 'partner', 'contact', 'fragen'] },
                ],
            },
            footer: {
                hours: true,
                awards: false,
                nearby: true,
                social: true,
                columns: 'own',
                groups: [
                    { name: 'Entdecken', links: ['products', 'exhibition', 'finder', 'projects', 'guide'] },
                    { name: 'Dein Projekt', links: projectPages },
                    { name: 'Für dich da', links: ['partner', ...sites, 'contact', 'booking', 'fragen'] },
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
                actionLabel: 'Termin vereinbaren',
                actionTarget: 'booking',
                secondActionLabel: 'Anrufen',
                secondActionTarget: 'phone',
                quickFacts: false,
            });
        return [
            builder.freePage({
                id: 'planung',
                name: 'Beratung und Planung',
                description: 'Beratung im Studio oder bei dir zu Hause.',
                blocks: [
                    opening(
                        'Leistungen',
                        'Erst planen, dann kaufen',
                        'Wir schauen uns Raum, Schornstein und Wärmebedarf an, bevor du dich entscheidest.',
                        'plan',
                    ),
                    builder.block('text', {
                        title: 'Das klären wir gemeinsam',
                        lead: 'Wie groß ist der Raum? Wo kann der Ofen stehen? Welcher Anschluss passt?\n\nDanach bekommst du ein Angebot mit Ofen, Zubehör und Einbau.',
                    }),
                    builder.block('process'),
                    builder.block('enquiry', { forms: ['offer'] }),
                ],
            }),
            builder.freePage({
                id: 'ofentausch',
                name: 'Ofentausch',
                description: 'Alten Ofen gegen einen neuen tauschen.',
                blocks: [
                    opening('Leistungen', 'Alter Ofen raus, neuer rein', 'Wir bauen aus, entsorgen und schließen den neuen Ofen an.', 'day'),
                    builder.block('comparisonTable', {
                        title: 'Was ist dabei?',
                        firstColumn: 'Nur der Ofen',
                        secondColumn: 'Mit Schornstein',
                        rows: [
                            { name: 'Alten Ofen ausbauen', first: 'Ja', second: 'Ja' },
                            { name: 'Neuen Ofen anschließen', first: 'Ja', second: 'Ja' },
                            { name: 'Schornstein erneuern', first: 'Nein', second: 'Ja' },
                            { name: 'Abnahme begleiten', first: 'Auf Wunsch', second: 'Ja' },
                        ],
                    }),
                    builder.block('costCalculator'),
                    builder.block('questions'),
                ],
            }),
            builder.freePage({
                id: 'schornstein',
                name: 'Schornstein',
                description: 'Neuer Schornstein oder Sanierung.',
                blocks: [
                    opening('Leistungen', 'Der passende Schornstein', 'Außen aus Edelstahl oder innen im Schacht. Wir sagen dir, was geht.', 'building'),
                    builder.block('services', { title: 'Das machen wir für dich', lead: '', look: 'image', picked: builder.first('services', 3) }),
                    builder.block('enquiry', { forms: ['offer'] }),
                ],
            }),
            builder.freePage({
                id: 'fragen',
                name: 'Häufige Fragen',
                description: 'Antworten rund um Kauf und Einbau.',
                blocks: [
                    opening('Gut zu wissen', 'Fragen und Antworten', 'Deine Frage ist nicht dabei? Ruf uns einfach an.', 'flame'),
                    builder.block('questions', { title: 'Kauf und Einbau' }),
                ],
            }),
            builder.freePage({
                id: 'partner',
                name: 'Für Fachpartner',
                description: 'Zusammenarbeit mit Architekten und Bauträgern.',
                blocks: [
                    opening('Zusammenarbeit', 'Gemeinsam bauen', 'Für Architekten und Bauträger haben wir feste Ansprechpersonen.', 'new-building'),
                    builder.block('team', { title: 'Deine Ansprechpersonen', lead: '' }),
                    builder.block('enquiry', { forms: ['general'] }),
                ],
            }),
        ];
    }

    // #endregion
}
