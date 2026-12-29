// #region Imports

import type { IWebsiteSettings } from '../theme/IWebsiteSettings.js';
import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

export class ExhibitionTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'exhibition';
    public readonly name = 'Schauraum';
    public readonly description = 'Die Ausstellung steht im Mittelpunkt und lädt zum Besuch ein.';

    // #endregion

    // #region Properties

    public override get look(): Partial<IWebsiteSettings> {
        return {
            design: 'article',
            mainColor: '#8c3b1f',
            secondColor: '#3f5b56',
            headingFont: 'outfit',
            textFont: 'inter',
        };
    }

    protected override get disabledPages(): readonly string[] {
        return ['guide', 'post'];
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Öfen zum Anfassen',
                lead: 'Komm vorbei, setz dich ans Feuer und vergleiche in Ruhe.',
                image: 'starter:exhibition',
                actionLabel: 'Ausstellung ansehen',
                actionTarget: 'exhibition',
            }),
            builder.block('products', { title: 'Gerade ausgestellt' }),
            builder.block('gallery'),
            builder.block('sites'),
            builder.block('team'),
            builder.block('reviews'),
            builder.block('callToAction'),
        ];
    }

    protected override globals(): GlobalAdjustments {
        return { header: { actionLabel: 'Besuch planen' } };
    }

    // #endregion
}
