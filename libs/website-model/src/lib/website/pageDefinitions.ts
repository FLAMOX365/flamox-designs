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
        name: 'Home',
        icon: 'home',
        slug: '',
        description: 'See stoves and fireplaces, get advice and have them installed.',
        inMenu: false,
    },
    {
        id: 'products',
        kind: 'fixed',
        name: 'Stoves',
        icon: 'flame',
        slug: 'stoves',
        description: 'All stoves with heat output, dimensions and location.',
        inMenu: true,
        lists: 'products',
        blocks: ['listingIntro', 'listingSearch', 'listingCategories', 'listingFilter', 'listingResults'],
    },
    {
        id: 'product',
        kind: 'fixed',
        name: 'Product page',
        icon: 'document',
        slug: 'stoves',
        description: 'Pictures, data and documents for the stove.',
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
        name: 'Find',
        icon: 'lightbulb',
        slug: 'find',
        description: 'Stove finder, comparison and wish list.',
        inMenu: false,
        lists: 'products',
        blocks: ['productFinder', 'productComparison', 'wishlist'],
    },
    {
        id: 'exhibition',
        kind: 'fixed',
        name: 'Exhibition',
        icon: 'buildingRetail',
        slug: 'exhibition',
        description: 'Which stoves are at which location.',
        inMenu: true,
        lists: 'exhibits',
        blocks: ['exhibitionIntro', 'exhibitionList'],
    },
    {
        id: 'sites',
        kind: 'fixed',
        name: 'Locations',
        icon: 'location',
        slug: 'locations',
        description: 'Addresses and opening hours.',
        inMenu: true,
        lists: 'sites',
        blocks: ['sitesIntro', 'siteFinder', 'sites'],
    },
    {
        id: 'site',
        kind: 'fixed',
        name: 'Location page',
        icon: 'building',
        slug: 'locations',
        description: 'Everything about one location.',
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
        description: 'The people behind the stoves.',
        inMenu: true,
        lists: 'people',
        blocks: ['team'],
    },
    {
        id: 'projects',
        kind: 'fixed',
        name: 'Customer projects',
        icon: 'image',
        slug: 'projects',
        description: "Stoves installed at customers' homes.",
        inMenu: true,
        lists: 'projects',
        blocks: ['projects'],
    },
    {
        id: 'project',
        kind: 'fixed',
        name: 'Project page',
        icon: 'image',
        slug: 'projects',
        description: 'One installed stove in detail.',
        inMenu: false,
        record: 'project',
        parent: 'projects',
        blocks: ['projectDetails', 'callToAction'],
    },
    {
        id: 'guide',
        kind: 'fixed',
        name: 'Guide',
        icon: 'book',
        slug: 'guide',
        description: 'Tips about heating with wood.',
        inMenu: true,
        lists: 'posts',
        blocks: ['guide'],
    },
    {
        id: 'post',
        kind: 'fixed',
        name: 'Article',
        icon: 'book',
        slug: 'guide',
        description: 'An article from the guide.',
        inMenu: false,
        record: 'post',
        parent: 'guide',
        blocks: ['postDetails'],
    },
    {
        id: 'service',
        kind: 'free',
        name: 'Installation and service',
        icon: 'hammer',
        slug: 'service',
        description: 'Installation, maintenance and costs.',
        inMenu: true,
    },
    {
        id: 'contact',
        kind: 'fixed',
        name: 'Contact',
        icon: 'mail',
        slug: 'contact',
        description: 'Phone, email and enquiry.',
        inMenu: true,
        blocks: ['contactWays', 'enquiry', 'sites'],
    },
    {
        id: 'imprint',
        kind: 'legal',
        name: 'Legal notice',
        icon: 'document',
        slug: 'legal-notice',
        description: 'Mandatory information.',
        inMenu: false,
        blocks: ['imprint'],
    },
    {
        id: 'privacy',
        kind: 'legal',
        name: 'Privacy',
        icon: 'shieldLock',
        slug: 'privacy',
        description: 'Privacy policy.',
        inMenu: false,
        blocks: ['privacy'],
    },
]);
