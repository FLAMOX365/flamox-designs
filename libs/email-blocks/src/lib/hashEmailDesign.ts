// #region Imports

import type { EmailDesignSettings } from '@flamox365/email-model';
import { createHash } from 'node:crypto';

// #endregion

/** Changes whenever the same settings would look different, so stored evidence names the look that was sent. */
const RENDERER_VERSION = 2;

/**
 * Identifies a look together with the renderer that draws it.
 *
 * @public
 * @param settings - The chosen look. The order of its properties makes no difference.
 * @returns A SHA-256 hash as hexadecimal text.
 */
export function hashEmailDesign(settings: EmailDesignSettings): string {
    const sorted = Object.fromEntries(Object.entries(settings).sort(([first], [second]) => first.localeCompare(second)));
    return createHash('sha256')
        .update(JSON.stringify({ rendererVersion: RENDERER_VERSION, settings: sorted }))
        .digest('hex');
}
