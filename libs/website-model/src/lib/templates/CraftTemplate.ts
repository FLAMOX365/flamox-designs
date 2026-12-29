// #region Imports

import type { IWebsiteSettings } from '../theme/IWebsiteSettings.js';
import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

export class CraftTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'craft';
    public readonly name = 'Handwerk und Montage';
    public readonly description = 'Für Betriebe, die vor allem einbauen, sanieren und warten.';

    // #endregion

    // #region Properties

    public override get look(): Partial<IWebsiteSettings> {
        return {
            design: 'compact',
            mainColor: '#23405c',
            secondColor: '#e08a2b',
            headingFont: 'archivo',
            textFont: 'inter',
            corners: 'square',
            spacing: 'tight',
            ground: 'cool',
        };
    }

    protected override get disabledPages(): readonly string[] {
        return ['finder', 'exhibition'];
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'Wir bauen deinen Kamin',
                lead: 'Planung, Schornstein, Einbau und Wartung aus einer Hand.',
                image: 'starter:country-house',
                actionLabel: 'Angebot anfragen',
                actionTarget: 'contact',
                secondActionLabel: 'Projekte ansehen',
                secondActionTarget: 'projects',
            }),
            builder.block('services', { look: 'image' }),
            builder.block('process'),
            builder.block('projects'),
            builder.block('comparisonTable'),
            builder.block('costCalculator'),
            builder.block('awards'),
            builder.block('questions'),
            builder.block('enquiry'),
        ];
    }

    protected override globals(): GlobalAdjustments {
        return { header: { search: false, wishlist: false, phone: true } };
    }

    // #endregion
}
