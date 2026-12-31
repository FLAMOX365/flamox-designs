// #region Imports

import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate } from './WebsiteTemplate.js';

// #endregion

export class SitesTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'sites';
    public readonly name = 'Several locations';
    public readonly description = 'Locations first, each with its own page and contact person.';

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Always close to you',
                lead: 'Find the nearest studio and see right away which stoves are there.',
                image: 'starter:building',
                actionLabel: 'Find a location',
                actionTarget: 'sites',
                secondActionLabel: 'View stoves',
                secondActionTarget: 'products',
            }),
            builder.block('sites'),
            builder.block('products', { source: 'new' }),
            builder.block('team'),
            builder.block('services'),
            builder.block('reviews'),
            builder.block('manufacturers'),
            builder.block('callToAction'),
        ];
    }

    // #endregion
}
