import type { WebsiteIntl, WebsiteLabel } from '@flamox365/website-model';

/** What the scripts say in the browser. */
const names = [
    'form.required',
    'form.invalid',
    'form.invalidEmail',
    'form.agreementRequired',
    'wishlist.title',
    'wishlist.entries',
    'wishlist.save',
    'wishlist.saved',
    'wishlist.saveItem',
    'wishlist.removeItem',
    'productListing.chooseAnother',
    'productListing.chosen',
    'productListing.viewComparison',
    'consent.choose',
    'consent.selection',
    'sites.title',
    'map.label',
    'map.site',
    'map.noSites',
    'map.showAll',
    'map.zoomIn',
    'map.zoomOut',
    'map.loading',
    'map.failed',
    'map.retry',
    'map.source',
    'location.use',
    'location.clear',
    'location.searching',
    'location.found',
    'location.unavailable',
    'location.timeout',
    'location.noPostcode',
] as const satisfies readonly WebsiteLabel[];

/** A label that a script can use. */
export type BrowserLabel = (typeof names)[number];

/** Writes the labels of the scripts as JSON for the page. */
export function browserLabels({ labels }: WebsiteIntl): string {
    return JSON.stringify(Object.fromEntries(names.map((name) => [name, labels[name]]))).replaceAll('<', '\\u003c');
}
