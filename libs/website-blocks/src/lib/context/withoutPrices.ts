// #region Imports

import { sentences } from './sentences.js';
import { isHeading } from './textParts.js';

// #endregion

/** An amount of money, for example `1.250,00 €`, `450,- €`, `EUR 99`, `120 Euro` or `450,-`. */
const amount = /(?:€|\b(?:EUR|Euro)\b)\s*\d|\d[\d.,\s'’–-]*(?:€|(?:EUR|Euro)\b)|\d,[-–—]{1,2}(?!\d)/iu;
const startsWithAmount = /^(?:\d|€|EUR\b)/iu;
const inBrackets = /\s*(?:\([^()]*\)|\[[^[\]]*\])/gu;

/**
 * Leaves out every sentence of a description that names a price, because the catalog of a manufacturer does not know that a website shows none.
 *
 * @remarks A heading whose text consists of prices only goes as well.
 */
export function withoutPrices(text: string, language = 'de'): string {
    if (!amount.test(text)) return text;
    const blocks: (readonly string[])[] = [];
    for (const block of text.replace(/\r\n?/gu, '\n').split(/\n[^\S\n]*\n/u)) {
        const lines = block.split('\n');
        const kept = lines.flatMap((line) => withoutPrice(line, language) ?? []);
        const isCut = kept.length < lines.length;
        if (isCut && kept.length <= 1 && announces(kept[0])) {
            // The heading of the prices can also stand alone above them.
            const above = blocks.at(-1);
            if (kept.length === 0 && above?.length === 1 && announces(above[0])) blocks.pop();
            continue;
        }
        blocks.push(kept);
    }
    return blocks.map((lines) => lines.join('\n')).join('\n\n');
}

/** Returns nothing when the line only names prices. */
function withoutPrice(line: string, language: string): string | undefined {
    if (!amount.test(line)) return line;
    const rest = line.replace(inBrackets, (part) => (amount.test(part) ? '' : part));
    // An abbreviation such as `zzgl.` can seem to end the sentence right before the amount.
    const parts = sentences(rest, language);
    const kept = parts.filter((part, index) => !amount.test(part) && !(startsWithAmount.test(parts[index + 1] ?? '') && amount.test(parts[index + 1] ?? '')));
    return kept.join('').trim() ? kept.join('').trimEnd() : undefined;
}

function announces(line = ''): boolean {
    return line.trim().endsWith(':') || isHeading(line.trim());
}
