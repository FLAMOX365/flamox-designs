// #region Imports

import { pageDefinitions, type IImage, type IPost, type IProduct, type ISite } from '@flamox365/website-model';
import type { WebsiteContext } from './WebsiteContext.js';
import { WebsiteNavigation } from './WebsiteNavigation.js';

// #endregion

type Entry = Readonly<Record<string, unknown>>;

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => `https://schema.org/${day}`);
const dimensions = ['width', 'height', 'depth'] as const;

/**
 * Describes a page in the vocabulary of schema.org, so that search engines understand organization, sites, products and articles.
 *
 * @remarks It repeats only what visitors see on the page as well. Own reviews stay out, because search engines do not accept them from the organization itself.
 */
export class StructuredData {
    // #region Fields

    private readonly _context: WebsiteContext;
    private readonly _origin: string;
    private readonly _address: string;
    private readonly _home: string;

    // #endregion

    // #region Ctor

    /**
     * @param address - The complete address of the page.
     */
    constructor(context: WebsiteContext, address: string) {
        this._context = context;
        this._address = address;
        this._origin = new URL(address).origin;
        this._home = this.absolute(context.routes.page('home') ?? '/');
    }

    // #endregion

    // #region Properties

    /** The description as JSON. No text in it can close the surrounding element. */
    public get json(): string {
        return JSON.stringify({ '@context': 'https://schema.org', '@graph': this.entries() }).replaceAll('<', '\\u003c');
    }

    private get companyId(): string {
        return `${this._home}#company`;
    }

    // #endregion

    // #region Methods

    private entries(): readonly Entry[] {
        const { page, sites, settings } = this._context;
        const record = pageDefinitions.find(({ id }) => id === page.id)?.record;
        const shownSites = record === 'site' ? [this._context.site] : ['home', 'sites', 'contact'].includes(page.id) ? sites : [];
        const product = record === 'product' ? this._context.product : undefined;
        const post = record === 'post' ? this._context.post : undefined;
        return [
            this.company(),
            ...(page.kind === 'home' ? [this.website()] : []),
            ...shownSites.map((site) => this.site(site)),
            // Search engines reject a product without a price.
            ...(product && settings.prices && product.price !== null ? [this.product(product, product.price)] : []),
            ...(post ? [this.post(post)] : []),
            ...this.questions(product),
            ...this.path(),
        ];
    }

    private company(): Entry {
        const { name, phone, email, social } = this._context.company;
        const profiles = social.map(({ url }) => url).filter((url) => url.startsWith('https://'));
        return {
            '@type': 'Organization',
            '@id': this.companyId,
            name,
            url: this._home,
            telephone: phone || undefined,
            email: email || undefined,
            sameAs: profiles.length ? profiles : undefined,
        };
    }

    private website(): Entry {
        return {
            '@type': 'WebSite',
            '@id': `${this._home}#website`,
            name: this._context.company.name,
            url: this._home,
            inLanguage: this._context.intl.locale,
            publisher: { '@id': this.companyId },
        };
    }

    private site(site: ISite): Entry {
        const { company, today } = this._context;
        const address = this._context.routes.page('site', site.id);
        const pictures = this.pictures(site.images?.length ? site.images : [site.image]);
        const closed = (site.closingDays ?? []).filter(({ to }) => to >= today);
        return {
            '@type': 'HomeGoodsStore',
            '@id': `${address ? this.absolute(address) : this._home}#site-${encodeURIComponent(site.id)}`,
            name: site.name.includes(company.name) ? site.name : `${company.name} ${site.name}`,
            description: site.description || undefined,
            url: address && this.absolute(address),
            telephone: site.phone || company.phone || undefined,
            email: company.email || undefined,
            image: pictures,
            address: {
                '@type': 'PostalAddress',
                streetAddress: site.street,
                postalCode: site.postcode,
                addressLocality: site.place ?? site.name,
                addressCountry: site.country,
            },
            geo:
                site.latitude === undefined || site.longitude === undefined
                    ? undefined
                    : { '@type': 'GeoCoordinates', latitude: site.latitude, longitude: site.longitude },
            hasMap: site.mapUrl,
            openingHoursSpecification: site.openingTimes?.length
                ? site.openingTimes.map(({ weekday, from, to }) => ({
                      '@type': 'OpeningHoursSpecification',
                      dayOfWeek: weekdays[weekday - 1],
                      opens: from,
                      closes: to,
                  }))
                : undefined,
            // The same time twice means closed for the whole day.
            specialOpeningHoursSpecification: closed.length
                ? closed.map(({ name, from, to }) => ({
                      '@type': 'OpeningHoursSpecification',
                      name,
                      validFrom: from,
                      validThrough: to,
                      opens: '00:00',
                      closes: '00:00',
                  }))
                : undefined,
            areaServed: site.area.length ? site.area : undefined,
            parentOrganization: { '@id': this.companyId },
        };
    }

    private product(product: IProduct, price: number): Entry {
        const shared = { priceCurrency: 'EUR', url: this._address, seller: { '@id': this.companyId } };
        return {
            '@type': 'Product',
            '@id': `${this._address}#product`,
            name: product.name,
            description: product.description || undefined,
            image: this.pictures([product.image, ...(product.roomImage ? [product.roomImage] : [])]),
            category: product.categoryName || undefined,
            brand: { '@type': 'Brand', name: product.brand ?? product.manufacturer },
            manufacturer: { '@type': 'Organization', name: product.manufacturer },
            ...Object.fromEntries(
                dimensions.map((name) => [name, product[name] === null ? undefined : { '@type': 'QuantitativeValue', value: product[name], unitCode: 'CMT' }]),
            ),
            weight: product.weightKg ? { '@type': 'QuantitativeValue', value: product.weightKg, unitCode: 'KGM' } : undefined,
            hasEnergyConsumptionDetails: this.energy(product.energyLabel),
            // Versions of a configurable product cost more than the lowest price.
            offers: product.configuration ? { '@type': 'AggregateOffer', lowPrice: price, ...shared } : { '@type': 'Offer', price, ...shared },
        };
    }

    private energy(label: string | null): Entry | undefined {
        const [, letter, plus = ''] = /^([A-G])(\+{0,3})$/u.exec(label?.trim() ?? '') ?? [];
        if (!letter) return undefined;
        const category = `${letter}${plus && `${plus.length}Plus`}`;
        return { '@type': 'EnergyConsumptionDetails', hasEnergyEfficiencyCategory: `https://schema.org/EUEnergyEfficiencyCategory${category}` };
    }

    private post(post: IPost): Entry {
        return {
            '@type': 'Article',
            '@id': `${this._address}#article`,
            headline: post.name,
            description: post.description || undefined,
            image: this.pictures([post.image]),
            datePublished: post.publishedOn,
            dateModified: post.updatedOn ?? post.publishedOn,
            inLanguage: this._context.intl.locale,
            mainEntityOfPage: this._address,
            author: { '@id': this.companyId },
            publisher: { '@id': this.companyId },
        };
    }

    private questions(product: IProduct | undefined): readonly Entry[] {
        const blocks = this._context.page.blocks.filter(({ enabled }) => enabled);
        const own = blocks.some(({ type }) => type === 'productQuestions') ? product?.questions : undefined;
        const sections = blocks.flatMap(({ properties }) => ('questions' in properties ? (properties.questions as IProduct['questions']) : []));
        const all = [...(own ?? []), ...sections].filter(({ question, answer }) => question.trim() && answer.trim());
        if (!all.length) return [];
        const mainEntity = all.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
        }));
        return [{ '@type': 'FAQPage', '@id': `${this._address}#questions`, mainEntity }];
    }

    private path(): readonly Entry[] {
        if (this._context.page.kind === 'home') return [];
        const itemListElement = new WebsiteNavigation(this._context).path.map(({ label, href }, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: label,
            item: href ? this.absolute(href) : this._address,
        }));
        return [{ '@type': 'BreadcrumbList', '@id': `${this._address}#path`, itemListElement }];
    }

    private pictures(images: readonly IImage[]): readonly string[] | undefined {
        const addresses = images.filter(({ src }) => src && !src.startsWith('data:')).map(({ src }) => this.absolute(src));
        return addresses.length ? addresses : undefined;
    }

    private absolute(address: string): string {
        return new URL(address, this._origin).href;
    }

    // #endregion
}
