// #region Imports

import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate } from './WebsiteTemplate.js';

// #endregion

export class SitesTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'sites';
    public readonly name = 'Mehrere Standorte';
    public readonly description = 'Standorte zuerst, jeder mit eigener Seite und Ansprechperson.';

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Immer in deiner Nähe',
                lead: 'Finde das nächste Studio und sieh gleich, welche Öfen dort stehen.',
                image: 'starter:building',
                actionLabel: 'Standort finden',
                actionTarget: 'sites',
                secondActionLabel: 'Öfen ansehen',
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
