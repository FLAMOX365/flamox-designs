// #region Imports

import {
    designs,
    StaticWebsiteContent,
    WebsiteFormat,
    WebsiteRoutes,
    websiteTemplates,
    type BlockType,
    type DesignId,
    type IBlock,
    type IWebsite,
    type IWebsiteSettings,
    type WebsiteTemplate,
} from '@flamox365/website-model';
import { WebsiteContext, type IWebsiteEditing } from '@flamox365/website-blocks';
import { sampleData, sampleLegalText, sampleReferences } from './content.js';
import { sampleVideoUrl } from './products.js';

// #endregion

const format = new WebsiteFormat();
const appearances: Readonly<Record<string, IWebsiteSettings['appearance']>> = { light: 'light', dark: 'dark', system: 'system' };

/** One template in one design, served below `/<template>/<design>`. */
export class ShowcaseWebsite {
    // #region Fields

    public readonly website: IWebsite;
    public readonly routes: WebsiteRoutes;
    private readonly _content = new StaticWebsiteContent(sampleData);

    // #endregion

    // #region Ctor

    private constructor(template: WebsiteTemplate, design: DesignId, parameters: Readonly<Record<string, string>>) {
        let count = 0;
        const { look } = template;
        const appearance = appearances[parameters['mode'] ?? ''];
        const website = template.create({
            references: sampleReferences,
            settings: { ...look, design, ...(appearance && { appearance }), ...(parameters['prices'] && { prices: parameters['prices'] === 'on' }) },
            createId: () => `block-${++count}`,
        });
        this.website = format.parse(ShowcaseWebsite.fill(website, parameters));
        this.routes = new WebsiteRoutes(this.website, {
            basePath: `/${template.id}/${design}`,
            bookingUrl: '/appointment',
            enquiryUrl: '/enquiry',
            postcodeUrl: '/postcode',
            parameters,
            references: sampleReferences,
        });
    }

    // #endregion

    // #region Methods

    /**
     * Finds the website of an address.
     *
     * @returns Nothing for an unknown template or design.
     */
    public static find(url: URL): ShowcaseWebsite | undefined {
        const [, templateId, designId] = url.pathname.split('/');
        const template = websiteTemplates.find((candidate) => candidate.id === templateId);
        const design = designs.find((candidate) => candidate.id === designId);
        const parameters = Object.fromEntries(
            ['mode', 'prices', 'preview', 'measure', 'logo'].flatMap((name) => (url.searchParams.has(name) ? [[name, url.searchParams.get(name) ?? '']] : [])),
        );
        return template && design && new ShowcaseWebsite(template, design.id, parameters);
    }

    /** Adds what a template leaves to the organization: legal texts, the address of a video, the logo and the decision to measure visits. */
    private static fill(website: IWebsite, { measure: measuring, logo }: Readonly<Record<string, string>>): unknown {
        const values: Readonly<Partial<Record<BlockType, object>>> = {
            video: { videoUrl: sampleVideoUrl },
            imprint: { text: sampleLegalText },
            privacy: { text: sampleLegalText },
        };
        const fillBlock = (block: IBlock) => ({ ...block, properties: { ...block.properties, ...values[block.type] } });
        const { consent, header } = website.globals;
        return {
            ...website,
            pages: website.pages.map((page) => ({ ...page, blocks: page.blocks.map(fillBlock) })),
            globals: {
                ...website.globals,
                header: { ...header, properties: { ...header.properties, ...(logo && { logo, logoImage: 'logo', logoDarkImage: 'logo-dark' }) } },
                consent: { ...consent, properties: { ...consent.properties, measure: measuring !== undefined, advertising: measuring === 'all' } },
            },
        };
    }

    /**
     * Prepares a page.
     *
     * @returns Nothing when the page or its record does not exist.
     */
    public async context(url: URL): Promise<WebsiteContext | undefined> {
        const visit = this.routes.resolve(url);
        const editing: IWebsiteEditing | undefined = this.routes.parameters['preview'] ? { parentOrigin: url.origin } : undefined;
        return visit && WebsiteContext.load({ website: this.website, content: this._content, routes: this.routes, visit, editing });
    }

    // #endregion
}
