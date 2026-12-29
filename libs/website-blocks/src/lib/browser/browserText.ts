import type { WebsiteText } from '../context/WebsiteTexts.js';

/** The page carries its texts only when it is not German. */
const source = document.getElementById('website-texts')?.textContent;
const texts = (source ? JSON.parse(source) : {}) as Readonly<Partial<Record<string, string>>>;

/** Writes a text of the blocks in the language of the page. */
export function browserText(text: WebsiteText, ...values: readonly (string | number)[]): string {
    return (texts[text] ?? text).replace(/\{(\d)\}/gu, (_, index: string) => String(values[Number(index)] ?? ''));
}
