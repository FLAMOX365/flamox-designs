// #region Imports

import { IntlCollection, type IntlLabel } from '@flamox365/design-model';
import { BreadcrumbsIntl } from './BreadcrumbsIntl.js';
import { ComparisonTableIntl } from './ComparisonTableIntl.js';
import { ConsentIntl } from './ConsentIntl.js';
import { ContactWaysIntl } from './ContactWaysIntl.js';
import { CostCalculatorIntl } from './CostCalculatorIntl.js';
import { EmptyBlockIntl } from './EmptyBlockIntl.js';
import { EnergyLabelIntl } from './EnergyLabelIntl.js';
import { EnquiryIntl } from './EnquiryIntl.js';
import { ExpansionIntl } from './ExpansionIntl.js';
import { FooterIntl } from './FooterIntl.js';
import { FormIntl } from './FormIntl.js';
import { GuideIntl } from './GuideIntl.js';
import { HeaderIntl } from './HeaderIntl.js';
import { ImprintIntl } from './ImprintIntl.js';
import { LocationIntl } from './LocationIntl.js';
import { MapIntl } from './MapIntl.js';
import { MessagesIntl } from './MessagesIntl.js';
import { PicturesIntl } from './PicturesIntl.js';
import { PrivacyIntl } from './PrivacyIntl.js';
import { ProductCardIntl } from './ProductCardIntl.js';
import { ProductComparisonIntl } from './ProductComparisonIntl.js';
import { ProductDataIntl } from './ProductDataIntl.js';
import { ProductDescriptionIntl } from './ProductDescriptionIntl.js';
import { ProductFinderIntl } from './ProductFinderIntl.js';
import { ProductListingIntl } from './ProductListingIntl.js';
import { ProductLocationsIntl } from './ProductLocationsIntl.js';
import { ProductOverviewIntl } from './ProductOverviewIntl.js';
import { ProductPriceIntl } from './ProductPriceIntl.js';
import { ProductsIntl } from './ProductsIntl.js';
import { ProjectDetailsIntl } from './ProjectDetailsIntl.js';
import { ProjectsIntl } from './ProjectsIntl.js';
import { QuickFactsIntl } from './QuickFactsIntl.js';
import { RangeIntl } from './RangeIntl.js';
import { ReviewsIntl } from './ReviewsIntl.js';
import { SearchIntl } from './SearchIntl.js';
import { SiteExhibitionIntl } from './SiteExhibitionIntl.js';
import { SiteFinderIntl } from './SiteFinderIntl.js';
import { SiteHoursIntl } from './SiteHoursIntl.js';
import { SitesIntl } from './SitesIntl.js';
import { VideoIntl } from './VideoIntl.js';
import { WishlistIntl } from './WishlistIntl.js';

// #endregion

/**
 * Everything the website itself says to visitors, in English until an application passes its translations.
 *
 * @public
 */
export class WebsiteIntl extends IntlCollection {
    // #region Fields

    public readonly header = new HeaderIntl();
    public readonly breadcrumbs = new BreadcrumbsIntl();
    public readonly footer = new FooterIntl();
    public readonly quickFacts = new QuickFactsIntl();
    public readonly imprint = new ImprintIntl();
    public readonly privacy = new PrivacyIntl();
    public readonly productListing = new ProductListingIntl();
    public readonly productCard = new ProductCardIntl();
    public readonly productPrice = new ProductPriceIntl();
    public readonly range = new RangeIntl();
    public readonly productData = new ProductDataIntl();
    public readonly productDescription = new ProductDescriptionIntl();
    public readonly productOverview = new ProductOverviewIntl();
    public readonly energyLabel = new EnergyLabelIntl();
    public readonly productLocations = new ProductLocationsIntl();
    public readonly siteExhibition = new SiteExhibitionIntl();
    public readonly products = new ProductsIntl();
    public readonly expansion = new ExpansionIntl();
    public readonly wishlist = new WishlistIntl();
    public readonly productComparison = new ProductComparisonIntl();
    public readonly productFinder = new ProductFinderIntl();
    public readonly sites = new SitesIntl();
    public readonly siteHours = new SiteHoursIntl();
    public readonly siteFinder = new SiteFinderIntl();
    public readonly location = new LocationIntl();
    public readonly map = new MapIntl();
    public readonly contactWays = new ContactWaysIntl();
    public readonly enquiry = new EnquiryIntl();
    public readonly form = new FormIntl();
    public readonly costCalculator = new CostCalculatorIntl();
    public readonly consent = new ConsentIntl();
    public readonly video = new VideoIntl();
    public readonly projects = new ProjectsIntl();
    public readonly projectDetails = new ProjectDetailsIntl();
    public readonly guide = new GuideIntl();
    public readonly reviews = new ReviewsIntl();
    public readonly comparisonTable = new ComparisonTableIntl();
    public readonly pictures = new PicturesIntl();
    public readonly messages = new MessagesIntl();
    public readonly search = new SearchIntl();
    public readonly emptyBlock = new EmptyBlockIntl();

    // #endregion

    // #region Ctor

    public constructor(locale = 'en') {
        super();
        this.locale = locale;
    }

    // #endregion
}

/**
 * Names a text of the website, for example `enquiry.send`.
 *
 * @public
 */
export type WebsiteLabel = IntlLabel<WebsiteIntl>;
