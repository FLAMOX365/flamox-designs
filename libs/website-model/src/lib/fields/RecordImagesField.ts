// #region Imports

import { z } from 'zod';
import { Field, type IFieldOptions } from './Field.js';
import type { ImagePlace } from './ImagePlace.js';
import type { ReferenceSource } from './IWebsiteReferences.js';

// #endregion

const maximumImages = 200;

/**
 * Options of a setting with images for single records.
 *
 * @public
 */
export interface IRecordImagesFieldOptions extends IFieldOptions {
    readonly source: ReferenceSource;
    /** The setting of the same block that selects the shown records. The designer offers an image only for these. */
    readonly picked?: string;
    /** Where the website shows the images. */
    readonly place?: ImagePlace;
}

/**
 * Own images for records of the organization, stored by the identifier of the record. A record without one keeps the image it brings.
 *
 * @public
 */
export class RecordImagesField extends Field<Record<string, string>> {
    // #region Fields

    public readonly kind = 'recordImages';
    public readonly source: ReferenceSource;
    public readonly picked: string | undefined;
    /** Where the website shows the images. */
    public readonly place: ImagePlace | undefined;

    // #endregion

    // #region Ctor

    constructor(options: IRecordImagesFieldOptions) {
        super(options);
        this.source = options.source;
        this.picked = options.picked;
        this.place = options.place;
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<Record<string, string>> {
        return z
            .record(z.string().min(1).max(120), z.string().min(1).max(200))
            .refine((images) => Object.keys(images).length <= maximumImages, 'There are too many images.');
    }

    // #endregion

    // #region Methods

    public createValue(): Record<string, string> {
        return {};
    }

    // #endregion
}
