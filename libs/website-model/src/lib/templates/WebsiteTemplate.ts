// #region Imports

import { findDesignTemplate, type DesignTemplateId, type IDesignTemplateLook } from '@flamox365/design-model';
import type { BlockProperties, GlobalBlockType } from '../blocks/blockDefinitions.js';
import type { IWebsiteReferences } from '../fields/IWebsiteReferences.js';
import { defaultWebsiteSettings, type IWebsiteSettings } from '../theme/IWebsiteSettings.js';
import type { IBlock, IPage, IWebsite } from '../website/IWebsite.js';
import type { StarterTexts } from './StarterTexts.js';
import { WebsiteBuilder } from './WebsiteBuilder.js';

// #endregion

/**
 * What a new website needs to know about its organization.
 *
 * @public
 */
export interface ITemplateOptions {
    /** @deprecated The website writes the titles of its pages itself, so a template no longer needs the name. */
    readonly companyName?: string;
    readonly references?: IWebsiteReferences;
    /** Keeps a look the user already chose. */
    readonly settings?: Partial<IWebsiteSettings>;
    readonly createId?: () => string;
    /** The starter texts in the language of the website. */
    readonly texts?: StarterTexts;
}

/**
 * Adjustments to the blocks that appear on every page.
 *
 * @public
 */
export type GlobalAdjustments = { readonly [TType in GlobalBlockType]?: Partial<BlockProperties<TType>> };

/**
 * A prepared website. Every template works with every design.
 *
 * @public
 */
export abstract class WebsiteTemplate {
    // #region Properties

    public abstract readonly id: DesignTemplateId;
    public abstract readonly name: string;
    public abstract readonly description: string;

    /** The look the template was drawn with. Emails, documents and booking pages share it. */
    public get look(): IDesignTemplateLook {
        return findDesignTemplate(this.id).look;
    }

    /** Standard pages that start turned off. */
    protected get disabledPages(): readonly string[] {
        return [];
    }

    // #endregion

    // #region Methods

    /** Creates a complete website that the user can change afterwards. */
    public create(options: ITemplateOptions): IWebsite {
        const builder = new WebsiteBuilder(options.references, options.createId, options.texts);
        const globals = this.globals(builder);
        return {
            version: 1,
            template: this.id,
            settings: { ...defaultWebsiteSettings, ...this.look, ...options.settings },
            globals: {
                notice: builder.block('notice', globals.notice, false),
                header: builder.block('header', globals.header),
                footer: builder.block('footer', globals.footer),
                consent: builder.block('consent', globals.consent),
            },
            pages: this.pages(builder),
        };
    }

    /** The sections of the home page. */
    protected abstract home(builder: WebsiteBuilder): readonly IBlock[];

    protected globals(_builder: WebsiteBuilder): GlobalAdjustments {
        return {};
    }

    protected pages(builder: WebsiteBuilder): readonly IPage[] {
        return builder.standardPages(this.home(builder), this.service(builder), this.disabledPages);
    }

    protected service(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Installation and service by our own team',
                lead: 'We install what we sell and look after it later too.',
                image: 'starter:day',
                actionLabel: 'Request service',
                actionTarget: 'contact',
                secondActionLabel: '',
                quickFacts: false,
            }),
            builder.block('text'),
            builder.block('process'),
            builder.block('comparisonTable'),
            builder.block('costCalculator'),
            builder.block('video'),
            builder.block('questions'),
            builder.block('enquiry'),
        ];
    }

    // #endregion
}
