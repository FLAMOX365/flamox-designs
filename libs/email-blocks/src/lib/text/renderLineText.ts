// #region Imports

import type { IMailLine } from '@flamox365/email-model';

// #endregion

/**
 * Writes a line for the text part of an email.
 *
 * @public
 * @param line - The line, whose value may carry a link.
 * @returns The visible text.
 */
export function renderLineText(line: IMailLine): string {
    return `${line.label}${line.value}${line.suffix}`.trim();
}
