import type { IProductConfiguration } from './IProductConfiguration.js';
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
    /** A JPEG with 1200 × 630 pixels for links in messengers and social networks. */
    readonly shareSrc?: string;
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
 * What can differ between the versions of a product.
 *
 * @public
 */
export interface ITechnicalValues {
    readonly powerKw: number | null;
    /** The range in which the product can be heated. */
    readonly minimumPowerKw?: number | null;
    readonly maximumPowerKw?: number | null;
    /** Dimensions in centimeters. */
    readonly width: number | null;
    readonly height: number | null;
    readonly depth: number | null;
    readonly weightKg?: number | null;
    readonly flue: string | null;
    readonly glass: string | null;
    /** The lining of the firebox. */
    readonly firebox?: string | null;
}

/**
 * A stove or fireplace from the catalog. Blocks leave out a technical value that is `null`.
 *
 * @public
 */
export interface IProduct extends ITechnicalValues {
    readonly id: string;
    readonly name: string;
    readonly manufacturer: string;
    /** The umbrella brand the manufacturer belongs to. */
    readonly brand?: string;
    readonly categoryId: string;
    /** The singular name of the category. */
    readonly categoryName: string;
    readonly description: string;
    readonly image: IImage;
    readonly roomImage?: IImage;
    readonly efficiency: number | null;
    readonly energyLabel: string | null;
    /** The series of the manufacturer the product belongs to. */
    readonly series?: string | null;
    readonly features: readonly string[];
    /** Facts the product finder needs in every language. */
    readonly heatsWithPellets?: boolean;
    readonly usesExteriorAir?: boolean;
    readonly showsLargeFire?: boolean;
    readonly storesHeat?: boolean;
    /** What the organization recommends, or an empty text. */
    readonly advice: string;
    readonly questions: readonly { readonly question: string; readonly answer: string }[];
    /** Similar products, best suggestion first. Without any the website shows no suggestions. */
    readonly similarIds: readonly string[];
    /** The lowest price in euros, or `null` for a price on request. */
    readonly price: number | null;
    /** What the price of this product includes and since when it applies. It replaces the note for all products. */
    readonly priceNote?: string;
    readonly isNew: boolean;
    readonly configuration: IProductConfiguration | null;
    /** The type says what a document contains, for example an operating manual. Visitors can search for it. */
    readonly documents: readonly { readonly name: string; readonly url: string; readonly size: string; readonly type?: string }[];
    readonly dataSheetUrl?: string;
    readonly videoUrl?: string;
    readonly siteIds: readonly string[];
    /** What is known about the exhibits at the sites of `siteIds`. */
    readonly exhibits?: readonly IExhibit[];
    /** The day until which the product is on display, ready to read. */
    readonly exhibitedUntil?: string;
}

/**
 * A product on display at a site.
 *
 * @public
 */
export interface IExhibit {
    readonly siteId: string;
    /** The version on display, for example its color. */
    readonly version?: string;
    /** The day somebody last checked that the product is there, ready to read. */
    readonly checkedOn?: string;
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
    /** The place of the address. Without it the name of the site stands behind the postcode. */
    readonly place?: string;
    /** The country as `DE`. */
    readonly country?: string;
    readonly phone: string;
    readonly image: IImage;
    readonly openingHours: readonly { readonly days: string; readonly time: string }[];
    readonly openingHoursShort: string;
    /** The same opening hours for search engines. Monday is 1, Sunday is 7, times are written as `09:30`. */
    readonly openingTimes?: readonly { readonly weekday: number; readonly from: string; readonly to: string }[];
    readonly personId?: string;
    /** Places nearby in which the organization works. */
    readonly area: readonly string[];
    /** Describes the size of the exhibition. */
    readonly size?: string;
    /** Own words about this site. They replace the text for all sites. */
    readonly description?: string;
    /** Own pictures of this site, the most important first. They replace the pictures for all sites. */
    readonly images?: readonly IImage[];
    readonly videoUrl?: string;
    /** The position in degrees, for the map and for distances. */
    readonly latitude?: number;
    readonly longitude?: number;
    /** Days or periods on which the site stays closed, as `YYYY-MM-DD`. */
    readonly closingDays?: readonly { readonly name?: string; readonly from: string; readonly to: string }[];
    /** The entry of the site in a map, for example its Google business profile. */
    readonly mapUrl?: string;
    /** The day of the last change as `YYYY-MM-DD`. */
    readonly updatedOn?: string;
}

/**
 * The site next to a postcode.
 *
 * @public
 */
export interface INearestSite extends ISite {
    /** Whole kilometers as the crow flies. It is missing when the position of the postcode is only an estimate. */
    readonly distance?: number;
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
    /** The page on which visitors book an appointment with this person. */
    readonly bookingUrl?: string;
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
    /** Further pictures. */
    readonly images?: readonly IImage[];
    readonly productId?: string;
    /** The site that did the work. */
    readonly siteId?: string;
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
    /** The days of publication and of the last change as `YYYY-MM-DD`. */
    readonly publishedOn?: string;
    readonly updatedOn?: string;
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
    readonly items: readonly {
        readonly text: string;
        readonly author: string;
        readonly date: string;
        readonly source?: string;
        /** The address of the original review. */
        readonly url?: string;
        /** The name of the site the review is about. */
        readonly site?: string;
    }[];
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
