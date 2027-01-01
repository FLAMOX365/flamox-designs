// #region Imports

import { z } from 'zod';
import { WebAddress } from '../content/WebAddress.js';

// #endregion

const recordKinds = ['product', 'category', 'site', 'project', 'post'] as const;
const contactKinds = ['booking', 'phone', 'email'] as const;
const linkPrefix = 'link:';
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
 * The destination of a link: a page, a record, a way to get in touch, or an address of its own.
 *
 * @remarks Stored as text, for example `products`, `site:berlin`, `booking` or `link:www.example.com`. An address of its own has to be a complete address on the web, so a website can never run a script or lead to a local file.
 *
 * @public
 */
export class WebsiteTarget {
    // #region Fields

    /** Validates a stored destination that belongs to the website and therefore has a name. */
    public static readonly schema: z.ZodType<string> = z.string().regex(pattern);

    /** Validates a stored destination or an address of its own. */
    public static readonly linkSchema: z.ZodType<string> = z
        .string()
        .max(500)
        .refine((value) => WebsiteTarget.parse(value) !== undefined, { message: 'The link needs a complete address.', params: { reason: 'address' } });

    // #endregion

    // #region Ctor

    private constructor(
        public readonly kind: 'page' | 'link' | RecordKind | ContactKind,
        /** The identifier of the page or record, or the complete address of a link. */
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
        const typed = WebsiteTarget.typedAddress(value);
        if (typed !== undefined) {
            const address = WebAddress.parse(typed);
            return address === undefined ? undefined : new WebsiteTarget('link', address);
        }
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

    /** Writes an address the way a person types it, even while it is not complete. */
    public static link(address: string): string {
        return linkPrefix + address;
    }

    /**
     * Reads back what a person typed as an address.
     *
     * @returns Nothing for a destination that belongs to the website.
     */
    public static typedAddress(value: string): string | undefined {
        return value.startsWith(linkPrefix) ? value.slice(linkPrefix.length) : undefined;
    }

    // #endregion
}
