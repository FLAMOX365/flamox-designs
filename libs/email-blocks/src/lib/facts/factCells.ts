// #region Imports

import type { IMailFact } from '@flamox365/email-model';
import { columns } from '../html/emailHtml.js';

// #endregion

/** Content of one cell with the attributes that give the cell its look. */
export interface IFactCell {
    readonly content: string;
    readonly attributes?: string;
}

/**
 * Two equal columns that stand below each other on phones; an odd last fact takes the full width. The look belongs to the cell itself, so neighbors
 * always have the same height.
 */
export function twoColumns(facts: ReadonlyArray<IMailFact>, gap: number, rowGap: number, renderCell: (fact: IMailFact, index: number) => IFactCell): string {
    const cells = facts.map((fact, index) => {
        const { content, attributes = ' class="stack"' } = renderCell(fact, index);
        return (span: string): string => `<td${span} valign="top"${attributes}>${content}</td>`;
    });
    const rows: string[] = [];
    for (let index = 0; index < cells.length; index += 2) {
        const [first, second] = cells.slice(index, index + 2);
        if (index > 0 && rowGap > 0) {
            rows.push(`<tr><td colspan="3" height="${rowGap}" style="height:${rowGap}px;font-size:0;line-height:0">&nbsp;</td></tr>`);
        }
        rows.push(
            second === undefined
                ? `<tr>${first?.(' colspan="3"') ?? ''}</tr>`
                : `<tr>${first?.('') ?? ''}<td class="gap" width="${gap}" style="width:${gap}px;font-size:0;line-height:0">&nbsp;</td>${second('')}</tr>`,
        );
    }
    // With a fixed table layout the gap keeps its width and both columns share the rest evenly.
    return columns(rows.join(''), 'table-layout:fixed');
}
