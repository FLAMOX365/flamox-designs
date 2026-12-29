// #region Imports

import type { BlockType } from '@flamox365/website-model';
import Awards from './Awards.astro';
import CallToAction from './CallToAction.astro';
import Categories from './Categories.astro';
import ComparisonTable from './ComparisonTable.astro';
import ContactWays from './ContactWays.astro';
import CostCalculator from './CostCalculator.astro';
import EnergyLabel from './EnergyLabel.astro';
import Enquiry from './Enquiry.astro';
import ExhibitionIntro from './ExhibitionIntro.astro';
import ExhibitionList from './ExhibitionList.astro';
import Gallery from './Gallery.astro';
import Guide from './Guide.astro';
import Hero from './Hero.astro';
import Imprint from './Imprint.astro';
import Introduction from './Introduction.astro';
import Manufacturers from './Manufacturers.astro';
import PostDetails from './PostDetails.astro';
import Privacy from './Privacy.astro';
import Process from './Process.astro';
import ProductComparison from './ProductComparison.astro';
import ProductData from './ProductData.astro';
import ProductDocuments from './ProductDocuments.astro';
import ProductFinder from './ProductFinder.astro';
import ProductLocations from './ProductLocations.astro';
import ProductQuestions from './ProductQuestions.astro';
import ProductVideo from './ProductVideo.astro';
import Products from './Products.astro';
import ProjectDetails from './ProjectDetails.astro';
import Projects from './Projects.astro';
import Questions from './Questions.astro';
import Reviews from './Reviews.astro';
import Services from './Services.astro';
import SimilarProducts from './SimilarProducts.astro';
import SiteArea from './SiteArea.astro';
import SiteContact from './SiteContact.astro';
import SiteExhibition from './SiteExhibition.astro';
import SiteFinder from './SiteFinder.astro';
import SiteGallery from './SiteGallery.astro';
import SiteHours from './SiteHours.astro';
import SiteIntro from './SiteIntro.astro';
import SiteProjects from './SiteProjects.astro';
import Sites from './Sites.astro';
import SitesIntro from './SitesIntro.astro';
import Team from './Team.astro';
import Text from './Text.astro';
import Video from './Video.astro';
import Wishlist from './Wishlist.astro';

// #endregion

/** Blocks that share a section or appear on every page have their own components in `page`. */
type ComposedBlock =
    | 'notice'
    | 'header'
    | 'footer'
    | 'consent'
    | 'listingIntro'
    | 'listingSearch'
    | 'listingCategories'
    | 'listingFilter'
    | 'listingResults'
    | 'productMedia'
    | 'productPrice'
    | 'productOptions';

/** The component of every block that stands on its own. */
export const blockComponents = {
    awards: Awards,
    callToAction: CallToAction,
    categories: Categories,
    comparisonTable: ComparisonTable,
    contactWays: ContactWays,
    costCalculator: CostCalculator,
    energyLabel: EnergyLabel,
    enquiry: Enquiry,
    exhibitionIntro: ExhibitionIntro,
    exhibitionList: ExhibitionList,
    gallery: Gallery,
    guide: Guide,
    hero: Hero,
    imprint: Imprint,
    introduction: Introduction,
    manufacturers: Manufacturers,
    postDetails: PostDetails,
    privacy: Privacy,
    process: Process,
    productComparison: ProductComparison,
    productData: ProductData,
    productDocuments: ProductDocuments,
    productFinder: ProductFinder,
    productLocations: ProductLocations,
    productQuestions: ProductQuestions,
    productVideo: ProductVideo,
    products: Products,
    projectDetails: ProjectDetails,
    projects: Projects,
    questions: Questions,
    reviews: Reviews,
    services: Services,
    similarProducts: SimilarProducts,
    siteArea: SiteArea,
    siteContact: SiteContact,
    siteExhibition: SiteExhibition,
    siteFinder: SiteFinder,
    siteGallery: SiteGallery,
    siteHours: SiteHours,
    siteIntro: SiteIntro,
    siteProjects: SiteProjects,
    sites: Sites,
    sitesIntro: SitesIntro,
    team: Team,
    text: Text,
    video: Video,
    wishlist: Wishlist,
} satisfies Record<Exclude<BlockType, ComposedBlock>, unknown>;
