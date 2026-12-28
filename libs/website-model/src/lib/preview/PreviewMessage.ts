// #region Imports

import { z } from 'zod';

// #endregion

const type = <TValue extends string>(value: TValue) => z.literal(`website-preview:${value}` as const);
const blockId = z.string().max(80);

const messageSchema = z.discriminatedUnion('type', [
    z.object({ type: type('ready') }),
    z.object({ type: type('select'), blockId }),
    z.object({ type: type('mark'), blockId: blockId.nullable(), scroll: z.boolean().default(false) }),
    z.object({ type: type('load'), url: z.string().max(8000) }),
]);

/**
 * A message between the designer and the embedded website.
 *
 * @remarks The website sends `ready` and `select`. The designer sends `mark` to highlight a block and `load` to show an address with the current draft without losing the scroll position.
 *
 * @public
 */
export type PreviewMessage = z.infer<typeof messageSchema>;

/**
 * Reads a message and ignores everything unknown. The receiver must check the origin first.
 *
 * @public
 */
export function parsePreviewMessage(value: unknown): PreviewMessage | undefined {
    return messageSchema.safeParse(value).data;
}
