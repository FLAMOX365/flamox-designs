import type { IQuickFact } from './IQuickFact.js';

/**
 * An image with its alternative text.
 *
 * @public
 */
export interface IImage {
    readonly src: string;
    readonly alt: string;
    readonly width?: number;
    readonly height?: number;
    readonly srcset?: string;
}

/**
 * The organization that owns the website.
 *
 * @public
 */
export interface ICompany {
    readonly name: string;
    readonly phone: string;
    readonly email: string;
    /** Profiles in social networks. Only `https` addresses appear. */
    readonly social: readonly { readonly name: string; readonly url: string }[];
    readonly quickFacts: readonly IQuickFact[];
}

/**
 * A color of a product.
 *
 * @public
 */
export interface IProductColor {
    readonly name: string;
    /** The color in the form `#rrggbb`. */
    readonly value: string;
    readonly image: IImage;
}

/**
 * A stove or fireplace from the catalog.
 *
 * @public
 */
export interface IProduct {
    readonly id: string;
    readonly name: string;
    readonly manufacturer: string;
    readonly categoryId: string;
    /** The singular name of the category. */
    readonly categoryName: string;
    readonly description: string;
    readonly image: IImage;
    readonly roomImage?: IImage;
    readonly powerKw: number;
    /** Dimensions in centimeters. */
    readonly width: number;
    readonly height: number;
    readonly depth: number;
    readonly flue: string;
    readonly efficiency: number;
    readonly energyLabel: string;
    readonly glass: string;
    readonly features: readonly string[];
    /** The price in euros, or `null` for a price on request. */
    readonly price: number | null;
    readonly isNew: boolean;
    readonly colors: readonly IProductColor[];
    readonly extras: readonly { readonly name: string; readonly price: number }[];
    readonly documents: readonly { readonly name: string; readonly url: string; readonly size: string }[];
    readonly dataSheetUrl?: string;
    readonly videoUrl?: string;
    readonly siteIds: readonly string[];
    /** The day until which the product is on display, ready to read. */
    readonly exhibitedUntil?: string;
}

/**
 * A group of products.
 *
 * @public
 */
export interface ICategory {
    readonly id: string;
    /** The plural name, for example for the menu. */
    readonly name: string;
    readonly description: string;
    readonly image: IImage;
    readonly roomImage?: IImage;
}

/**
 * A location of the organization.
 *
 * @public
 */
export interface ISite {
    readonly id: string;
    readonly name: string;
    readonly street: string;
    readonly postcode: string;
    readonly phone: string;
    readonly image: IImage;
    readonly openingHours: readonly { readonly days: string; readonly time: string }[];
    readonly openingHoursShort: string;
    readonly personId?: string;
    /** Places nearby in which the organization works. */
    readonly area: readonly string[];
    /** Describes the size of the exhibition. */
    readonly size?: string;
}

/**
 * A person who agreed to appear on the website.
 *
 * @public
 */
export interface IPerson {
    readonly id: string;
    readonly name: string;
    readonly role: string;
    readonly description: string;
    readonly image?: IImage;
}

/**
 * The symbol of a service.
 *
 * @public
 */
export type ServiceIcon = 'chat' | 'rulerPen' | 'wrench' | 'clipboardCheckmark' | 'home' | 'box';

/**
 * Something the organization does.
 *
 * @public
 */
export interface IService {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly icon: ServiceIcon;
    readonly image: IImage;
}

/**
 * A finished installation.
 *
 * @public
 */
export interface IProject {
    readonly id: string;
    readonly name: string;
    readonly place: string;
    readonly description: string;
    readonly story?: string;
    readonly image: IImage;
    readonly productId?: string;
}

/**
 * An article of the guide.
 *
 * @public
 */
export interface IPost {
    readonly id: string;
    readonly name: string;
    readonly topic: string;
    /** The day of publication, ready to read. */
    readonly date: string;
    readonly description: string;
    readonly minutes: number;
    readonly image: IImage;
    readonly sections: readonly { readonly title: string; readonly text: string; readonly points?: readonly string[] }[];
}

/**
 * The published reviews of the organization.
 *
 * @public
 */
export interface IReviews {
    readonly average?: { readonly value: number; readonly count: number };
    readonly items: readonly { readonly text: string; readonly author: string; readonly date: string; readonly source?: string }[];
}

/**
 * A certificate or membership.
 *
 * @public
 */
export interface IAward {
    readonly name: string;
    readonly description: string;
    readonly icon: 'awardCertificate' | 'handshake' | 'graduationCap';
}

/**
 * A map that loads only after the visitor agrees.
 *
 * @public
 */
export interface ISiteMap {
    /** The `https` address of the embedded map. */
    readonly url: string;
    readonly provider: string;
}
