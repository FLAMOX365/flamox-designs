// #region Imports

import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

export class PremiumTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'premium';
    public readonly name = 'Premium';
    public readonly description = 'A few large images and lots of calm, for high-end installations.';

    // #endregion

    // #region Properties

    protected override get disabledPages(): readonly string[] {
        return ['finder'];
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Fire that belongs to your house',
                lead: 'We design fireplaces together with you and your architect.',
                image: 'starter:loft',
                actionLabel: 'View projects',
                actionTarget: 'projects',
                secondActionLabel: '',
                quickFacts: false,
            }),
            builder.block('projects', { picked: builder.first('projects', 3) }),
            builder.block('introduction', { image: 'starter:country-house', title: 'Every fireplace starts with a drawing' }),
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
