// #region Imports

import type { IMailFact } from './IMailFact.js';
import type { IMailLine } from './IMailLine.js';

// #endregion

/**
 * One finished content element of a message. Every placeholder is filled in, every address is checked, and the text of `DYNAMIC_CONTENT` was already
 * reduced to harmless markup. A `FOOTNOTE` is the fixed closing line below the signature that nobody can edit.
 *
 * @public
 */
export type MailBlock =
    | { readonly kind: 'HEADING'; readonly text: string }
    | { readonly kind: 'PARAGRAPH'; readonly text: string }
    | { readonly kind: 'NOTICE'; readonly text: string }
    | { readonly kind: 'CODE'; readonly fact: IMailFact }
    | { readonly kind: 'FACTS'; readonly facts: ReadonlyArray<IMailFact> }
    | { readonly kind: 'BUTTON'; readonly label: string; readonly url: string }
    | { readonly kind: 'LINK'; readonly line: IMailLine }
    | { readonly kind: 'LIST'; readonly ordered: boolean; readonly items: ReadonlyArray<string> }
    | { readonly kind: 'DIVIDER' }
    | { readonly kind: 'SPACER'; readonly height: number }
    | { readonly kind: 'SIGNATURE'; readonly text: string; readonly lines: ReadonlyArray<IMailLine> }
    | { readonly kind: 'FOOTNOTE'; readonly text: string }
    | { readonly kind: 'DYNAMIC_CONTENT'; readonly html: string };

/**
 * The kind of a content element.
 *
 * @public
 */
export type MailBlockKind = MailBlock['kind'];

/**
 * The content element of one kind.
 *
 * @public
 * @typeParam TKind - The kind of the element.
 */
export type MailBlockOf<TKind extends MailBlockKind> = Extract<MailBlock, { readonly kind: TKind }>;
