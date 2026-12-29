// #region Imports

import type { IWebsiteSettings } from '../theme/IWebsiteSettings.js';
import type { IBlock } from '../website/IWebsite.js';
import type { WebsiteBuilder } from './WebsiteBuilder.js';
import { WebsiteTemplate } from './WebsiteTemplate.js';

// #endregion

export class StudioTemplate extends WebsiteTemplate {
    // #region Fields

    public readonly id = 'studio';
    public readonly name = 'Kaminstudio';
    public readonly description = 'Der komplette Auftritt: Öfen, Ausstellung, Projekte und Ratgeber.';

    // #endregion

    // #region Properties

    public override get look(): Partial<IWebsiteSettings> {
        return {
            design: 'stage',
            mainColor: '#b3261e',
            secondColor: '#e3a11c',
            headingFont: 'manrope',
            textFont: 'inter',
            ground: 'warm',
        };
    }

    // #endregion

    // #region Methods

    protected home(builder: WebsiteBuilder): readonly IBlock[] {
        return [
            builder.block('hero'),
            builder.block('categories'),
            builder.block('products'),
            builder.block('introduction'),
            builder.block('services'),
            builder.block('process'),
            builder.block('projects'),
            builder.block('reviews'),
            builder.block('manufacturers'),
            builder.block('awards'),
            builder.block('guide', { picked: builder.first('posts', 3), topics: false }),
            builder.block('sites'),
            builder.block('questions'),
            builder.block('callToAction'),
        ];
    }

    // #endregion
}
