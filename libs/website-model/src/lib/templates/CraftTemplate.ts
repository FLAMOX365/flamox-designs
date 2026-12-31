// #region Imports

import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate, type GlobalAdjustments } from './WebsiteTemplate.js';

// #endregion

export class CraftTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'craft';
    public readonly name = 'Craft and installation';
    public readonly description = 'For businesses that mainly install, renovate and maintain.';

    // #endregion

    // #region Properties

    protected override get disabledPages(): readonly string[] {
        return ['finder', 'exhibition'];
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero', {
                title: 'We build your fireplace',
                lead: 'Planning, chimney, installation and service from one source.',
                image: 'starter:country-house',
                actionLabel: 'Request a quote',
                actionTarget: 'contact',
                secondActionLabel: 'View projects',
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
