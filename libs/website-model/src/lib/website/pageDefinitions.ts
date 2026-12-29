import type { BlockType } from '../blocks/blockDefinitions.js';
import type { ReferenceSource } from '../fields/IWebsiteReferences.js';
import type { RecordKind } from '../routes/WebsiteTarget.js';
import type { IPage } from './IWebsite.js';

/**
 * Describes a page that every website contains.
 *
 * @public
 */
export interface IPageDefinition {
    readonly id: string;
    readonly kind: IPage['kind'];
    readonly name: string;
    readonly icon: string;
    readonly slug: string;
    readonly description: string;
    readonly inMenu: boolean;
    /** The page shows one record, whose identifier follows the address. */
    readonly record?: RecordKind;
    /** The page that lists the records. */
    readonly parent?: string;
    /** The records the page is about. Without any it is blank. */
    readonly lists?: ReferenceSource;
    /** The fixed structure. Pages without it accept any free block. */
    readonly blocks?: readonly BlockType[];
}

/**
 * Every page of a new website in menu order.
 *
 * @public
 */
export const pageDefinitions: readonly IPageDefinition[] = Object.freeze([
    {
        id: 'home',
        kind: 'home',
        name: 'Startseite',
        icon: 'home',
        slug: '',
        description: 'Öfen und Kamine ansehen, beraten lassen und einbauen lassen.',
        inMenu: false,
    },
    {
        id: 'products',
        kind: 'fixed',
        name: 'Öfen',
        icon: 'flame',
        slug: 'oefen',
        description: 'Alle Öfen mit Leistung, Maßen und Standort.',
        inMenu: true,
        lists: 'products',
        blocks: ['listingIntro', 'listingSearch', 'listingCategories', 'listingFilter', 'listingResults'],
    },
    {
        id: 'product',
        kind: 'fixed',
        name: 'Artikelseite',
        icon: 'document',
        slug: 'oefen',
        description: 'Bilder, Daten und Unterlagen zum Ofen.',
        inMenu: false,
        record: 'product',
        parent: 'products',
        blocks: [
            'productMedia',
            'productPrice',
            'productOptions',
            'productData',
            'energyLabel',
            'productDocuments',
            'productVideo',
            'productLocations',
            'productQuestions',
            'similarProducts',
        ],
    },
    {
        id: 'finder',
        kind: 'fixed',
        name: 'Finden',
        icon: 'lightbulb',
        slug: 'finden',
        description: 'Ofenfinder, Vergleich und Merkliste.',
        inMenu: false,
        lists: 'products',
        blocks: ['productFinder', 'productComparison', 'wishlist'],
    },
    {
        id: 'exhibition',
        kind: 'fixed',
        name: 'Ausstellung',
        icon: 'buildingRetail',
        slug: 'ausstellung',
        description: 'Welche Öfen an welchem Standort stehen.',
        inMenu: true,
        lists: 'exhibits',
        blocks: ['exhibitionIntro', 'exhibitionList'],
    },
    {
        id: 'sites',
        kind: 'fixed',
        name: 'Standorte',
        icon: 'location',
        slug: 'standorte',
        description: 'Adressen und Öffnungszeiten.',
        inMenu: true,
        lists: 'sites',
        blocks: ['sitesIntro', 'siteFinder', 'sites'],
    },
    {
        id: 'site',
        kind: 'fixed',
        name: 'Standortseite',
        icon: 'building',
        slug: 'standorte',
        description: 'Alles zu einem Standort.',
        inMenu: false,
        record: 'site',
        parent: 'sites',
        blocks: ['siteIntro', 'siteHours', 'siteContact', 'siteGallery', 'siteExhibition', 'siteProjects', 'siteArea', 'enquiry'],
    },
    {
        id: 'team',
        kind: 'fixed',
        name: 'Team',
        icon: 'people',
        slug: 'team',
        description: 'Die Menschen hinter den Öfen.',
        inMenu: true,
        lists: 'people',
        blocks: ['team'],
    },
    {
        id: 'projects',
        kind: 'fixed',
        name: 'Kundenprojekte',
        icon: 'image',
        slug: 'projekte',
        description: 'Eingebaute Öfen bei Kunden.',
        inMenu: true,
        lists: 'projects',
        blocks: ['projects'],
    },
    {
        id: 'project',
        kind: 'fixed',
        name: 'Projektseite',
        icon: 'image',
        slug: 'projekte',
        description: 'Ein eingebauter Ofen im Detail.',
        inMenu: false,
        record: 'project',
        parent: 'projects',
        blocks: ['projectDetails', 'callToAction'],
    },
    {
        id: 'guide',
        kind: 'fixed',
        name: 'Ratgeber',
        icon: 'book',
        slug: 'ratgeber',
        description: 'Tipps rund ums Heizen mit Holz.',
        inMenu: true,
        lists: 'posts',
        blocks: ['guide'],
    },
    {
        id: 'post',
        kind: 'fixed',
        name: 'Beitrag',
        icon: 'book',
        slug: 'ratgeber',
        description: 'Ein Beitrag aus dem Ratgeber.',
        inMenu: false,
        record: 'post',
        parent: 'guide',
        blocks: ['postDetails'],
    },
    { id: 'service', kind: 'free', name: 'Montage und Service', icon: 'hammer', slug: 'service', description: 'Montage, Wartung und Kosten.', inMenu: true },
    {
        id: 'contact',
        kind: 'fixed',
        name: 'Kontakt',
        icon: 'mail',
        slug: 'kontakt',
        description: 'Telefon, E-Mail und Anfrage.',
        inMenu: true,
        blocks: ['contactWays', 'enquiry', 'sites'],
    },
    {
        id: 'imprint',
        kind: 'legal',
        name: 'Impressum',
        icon: 'document',
        slug: 'impressum',
        description: 'Pflichtangaben.',
        inMenu: false,
        blocks: ['imprint'],
    },
    {
        id: 'privacy',
        kind: 'legal',
        name: 'Datenschutz',
        icon: 'shieldLock',
        slug: 'datenschutz',
        description: 'Datenschutzerklärung.',
        inMenu: false,
        blocks: ['privacy'],
    },
]);
