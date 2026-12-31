// #region Imports

import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

export class BusinessCardTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'business-card';
    public readonly name = 'Business card';
    public readonly description = 'A short page with the essentials, quickly done.';

    // #endregion

    // #region Properties

    protected override get disabledPages(): readonly string[] {
        return ['products', 'product', 'finder', 'exhibition', 'projects', 'project', 'guide', 'post', 'service'];
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Your stove builder nearby',
                lead: 'Advice, installation and service. Just give us a call.',
                image: 'starter:building',
                actionLabel: 'Call',
                actionTarget: 'phone',
            }),
            builder.block('services', { picked: builder.first('services', 3) }),
            builder.block('sites', { picked: builder.first('sites', 1) }),
            builder.block('awards'),
        ];
    }

    protected override globals(): GlobalAdjustments {
        return { header: { search: false, wishlist: false } };
    }

    // #endregion
}
