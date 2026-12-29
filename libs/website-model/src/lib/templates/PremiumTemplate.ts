// #region Imports

import type { IWebsiteSettings } from '../theme/IWebsiteSettings.js';
import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

export class PremiumTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'premium';
    public readonly name = 'Premium';
    public readonly description = 'Wenige große Bilder und viel Ruhe für hochwertige Anlagen.';

    // #endregion

    // #region Properties

    public override get look(): Partial<IWebsiteSettings> {
        return {
            design: 'magazine',
            mainColor: '#6b4a2f',
            secondColor: '#a9927a',
            headingFont: 'newsreader',
            textFont: 'source-serif-4',
            corners: 'square',
            spacing: 'wide',
            ground: 'warm',
        };
    }

    protected override get disabledPages(): readonly string[] {
        return ['finder'];
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Feuer, das zu deinem Haus gehört',
                lead: 'Wir entwerfen Kamine zusammen mit dir und deinem Architekten.',
                image: 'starter:loft',
                actionLabel: 'Projekte ansehen',
                actionTarget: 'projects',
                secondActionLabel: '',
                quickFacts: false,
            }),
            builder.block('projects', { picked: builder.first('projects', 3) }),
            builder.block('introduction', { image: 'starter:country-house', title: 'Jeder Kamin beginnt mit einer Zeichnung' }),
            builder.block('products', { picked: builder.first('products', 3) }),
            builder.block('reviews', { count: '1', average: false }),
            builder.block('callToAction', { image: 'starter:country-house' }),
        ];
    }

    protected override globals(): GlobalAdjustments {
        return { header: { search: false } };
    }

    // #endregion
}
