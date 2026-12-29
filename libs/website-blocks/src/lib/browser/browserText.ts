import type { VisitorText } from '@flamox365/website-model';

/** The page carries only the texts that differ from the German ones in the scripts. */
const source = document.getElementById('website-texts')?.textContent;
const texts = (source ? JSON.parse(source) : {}) as Readonly<Partial<Record<string, string>>>;

/** Writes a text of the blocks in the language of the page. */
export function browserText(text: VisitorText, ...values: readonly (string | number)[]): string {
    return (texts[text] ?? text).replace(/\{(\d)\}/gu, (_, index: string) => String(values[Number(index)] ?? ''));
}
