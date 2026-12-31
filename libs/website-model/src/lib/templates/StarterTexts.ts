/**
 * The texts a new website starts with, by their English wording. An address starts with a slash, for example `/stoves`.
 *
 * @remarks `listStarterTexts` names every text. One without a translation stays English.
 *
 * @public
 */
export type StarterTexts = Readonly<Partial<Record<string, string>>>;
