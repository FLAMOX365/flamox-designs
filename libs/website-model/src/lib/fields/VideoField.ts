// #region Imports

import { z } from 'zod';
import { VideoLink } from '../content/VideoLink.js';
import { Field, type IFieldOptions } from './Field.js';
import type { MissingContent } from './MissingContent.js';

// #endregion

/**
 * A link to a video on YouTube or Vimeo.
 *
 * @public
 */
export class VideoField extends Field<string> {
    // #region Fields

    public readonly kind = 'video';

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions) {
        super(options);
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<string> {
        return z
            .string()
            .max(300)
            .refine((value) => !value || VideoLink.parse(value) !== undefined, 'The video needs a link from YouTube or Vimeo.');
    }

    // #endregion

    // #region Methods

    public createValue(): string {
        return '';
    }

    public override missing(value: unknown): MissingContent | undefined {
        return typeof value === 'string' && VideoLink.parse(value) ? undefined : 'video';
    }

    // #endregion
}
