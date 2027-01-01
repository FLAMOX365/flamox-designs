// #region Imports

import type { ElementIntlBase } from '@pixel-brewery/mosaik-elements';
import type { WebsiteIntl } from './WebsiteIntl.js';

// #endregion

/**
 * Texts that appear in the same area of the website.
 *
 * @public
 */
export interface IWebsiteTextArea {
    readonly id: string;
    readonly name: string;
    readonly intl: readonly { [TName in keyof WebsiteIntl]: WebsiteIntl[TName] extends ElementIntlBase ? TName : never }[keyof WebsiteIntl][];
}

/**
 * All texts that an organization can replace by own words.
 *
 * @public
 */
export const websiteTextAreas: readonly IWebsiteTextArea[] = Object.freeze([
    { id: 'navigation', name: 'Menu and footer', intl: ['header', 'breadcrumbs', 'footer', 'imprint', 'privacy'] },
    {
        id: 'products',
        name: 'Stoves',
        intl: [
            'productListing',
            'productCard',
            'productPrice',
            'range',
            'productData',
            'productDescription',
            'productOverview',
            'energyLabel',
            'productLocations',
            'siteExhibition',
            'products',
            'expansion',
        ],
    },
    { id: 'finder', name: 'Find, compare and save', intl: ['wishlist', 'productComparison', 'productFinder'] },
    { id: 'sites', name: 'Sites and appointments', intl: ['quickFacts', 'sites', 'siteHours', 'siteFinder', 'location', 'map', 'contactWays'] },
    { id: 'enquiry', name: 'Enquiries', intl: ['enquiry', 'form', 'costCalculator'] },
    { id: 'consent', name: 'Consent and videos', intl: ['consent', 'video'] },
    { id: 'content', name: 'Projects, guide and reviews', intl: ['projects', 'projectDetails', 'guide', 'reviews', 'comparisonTable'] },
    { id: 'messages', name: 'Messages after errors', intl: ['messages'] },
]);
