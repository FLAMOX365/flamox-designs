// #region Imports

import { z } from 'zod';

// #endregion

const recordKinds = ['product', 'category', 'site', 'project', 'post'] as const;
const contactKinds = ['booking', 'phone', 'email'] as const;
const pattern = /^(?:(?:product|category|site|project|post):[^\s:]{1,120}|[a-z][a-z0-9-]{0,79})$/u;

/**
 * A kind of record that has its own address.
 *
 * @public
 */
export type RecordKind = (typeof recordKinds)[number];

/**
 * A destination outside the pages of the website.
 *
 * @public
 */
export type ContactKind = (typeof contactKinds)[number];

/**
 * The destination of a link: a page, a record, or a way to get in touch.
 *
 * @remarks Stored as text, for example `products`, `site:berlin` or `booking`. Free addresses are not possible, so a website can never link to an unchecked URL.
 *
 * @public
 */
export class WebsiteTarget {
    // #region Fields

    /** Validates the stored text. */
    public static readonly schema: z.ZodType<string> = z.string().regex(pattern);

    // #endregion

    // #region Ctor

    private constructor(
        public readonly kind: 'page' | RecordKind | ContactKind,
        public readonly id: string,
    ) {}

    // #endregion

    // #region Methods

    /**
     * Reads a stored destination.
     *
     * @returns Nothing when the text is not a valid destination.
     */
    public static parse(value: string): WebsiteTarget | undefined {
        if (!pattern.test(value)) return undefined;
        const contact = contactKinds.find((kind) => kind === value);
        if (contact) return new WebsiteTarget(contact, '');
        const separator = value.indexOf(':');
        const record = recordKinds.find((kind) => kind === value.slice(0, Math.max(separator, 0)));
        return record ? new WebsiteTarget(record, value.slice(separator + 1)) : new WebsiteTarget('page', value);
    }

    /** Writes the destination of a record. */
    public static record(kind: RecordKind, id: string): string {
        return `${kind}:${id}`;
    }

    // #endregion
}
