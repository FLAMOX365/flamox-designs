// #region Imports

import type { IWebsiteSettings } from '../theme/IWebsiteSettings.js';
import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

export class BusinessCardTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'business-card';
    public readonly name = 'Visitenkarte';
    public readonly description = 'Eine kurze Seite mit dem Nötigsten, schnell fertig.';

    // #endregion

    // #region Properties

    public override get look(): Partial<IWebsiteSettings> {
        return {
            design: 'focus',
            mainColor: '#1f4e5f',
            secondColor: '#d98e4a',
            headingFont: 'dm-sans',
            textFont: 'dm-sans',
            corners: 'round',
        };
    }

    protected override get disabledPages(): readonly string[] {
        return ['products', 'product', 'finder', 'exhibition', 'projects', 'project', 'guide', 'post', 'service'];
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Dein Ofenbauer in der Nähe',
                lead: 'Beratung, Einbau und Wartung. Ruf einfach an.',
                image: 'starter:building',
                actionLabel: 'Anrufen',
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
