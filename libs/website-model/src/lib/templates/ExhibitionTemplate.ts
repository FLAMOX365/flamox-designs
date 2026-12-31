// #region Imports

import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

export class ExhibitionTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'exhibition';
    public readonly name = 'Showroom';
    public readonly description = 'The showroom takes center stage and invites people to visit.';

    // #endregion

    // #region Properties

    protected override get disabledPages(): readonly string[] {
        return ['guide', 'post'];
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Stoves to touch and try',
                lead: 'Come by, sit by the fire and compare at your own pace.',
                image: 'starter:exhibition',
                actionLabel: 'See the exhibition',
                actionTarget: 'exhibition',
            }),
            builder.block('products', { title: 'Currently on display' }),
            builder.block('gallery'),
            builder.block('sites'),
            builder.block('team'),
            builder.block('reviews'),
            builder.block('callToAction'),
        ];
    }

    protected override globals(): GlobalAdjustments {
        return { header: { actionLabel: 'Plan a visit' } };
    }

    // #endregion
}
