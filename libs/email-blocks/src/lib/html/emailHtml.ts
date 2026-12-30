/** Escapes text for element content and quoted attributes. */
export function escapeHtml(value: string): string {
    return value.replace(/&/gu, '&amp;').replace(/</gu, '&lt;').replace(/>/gu, '&gt;').replace(/"/gu, '&quot;').replace(/'/gu, '&#39;');
}

/** Addresses and other endless words; they may break anywhere instead of widening the email. */
const ENDLESS_WORD = /(?=\S{20,})\S*[@/]\S*|\S{30,}/gu;

/** Document numbers such as AN-2027-0311, short enough to stay on one line on every phone. */
const DOCUMENT_NUMBER = /(?<![\p{L}\d-])(?=[\p{L}\d-]{4,16}(?![\p{L}\d-]))[\p{L}\d]+(?:-[\p{L}\d]+)*-\d+(?:-[\p{L}\d]+)*(?![\p{L}\d-])/gu;

/** Escapes authored text and keeps its line breaks and repeated spaces. */
export function textToHtml(value: string): string {
    return escapeHtml(value.replace(/\r\n?/gu, '\n'))
        .replace(ENDLESS_WORD, (word) => `<span style="word-break:break-word">${word}</span>`)
        .replace(DOCUMENT_NUMBER, (number) => `<span style="white-space:nowrap">${number}</span>`)
        .replace(/ {2,}/gu, (spaces) => '&nbsp;'.repeat(spaces.length))
        .replace(/\n/gu, '<br>');
}

/** Layout table over the full width of its place. */
export function table(rows: string, attributes = ''): string {
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${attributes || ' style="border-collapse:separate;width:100%"'}>${rows}</table>`;
}

/** Layout table whose `stack` cells stand below each other on phones. */
export function columns(rows: string, css = ''): string {
    return table(rows, ` class="cols" style="border-collapse:separate;width:100%${css === '' ? '' : `;${css}`}"`);
}

/** One table row with a single cell. */
export function row(content: string, attributes = ''): string {
    return `<tr><td${attributes}>${content}</td></tr>`;
}

/** Centred column with a fixed width on large screens that shrinks on phones. */
export function frame(width: number, rows: string): string {
    return `<table role="presentation" align="center" width="${width}" cellpadding="0" cellspacing="0" border="0" class="frame" style="border-collapse:separate;width:100%;max-width:${width}px;margin:0 auto">${rows}</table>`;
}

/** Places parts below each other with an even gap; empty parts take no space. */
export function stack(parts: ReadonlyArray<string>, gap: number): string {
    const visible = parts.filter((part) => part !== '');
    return visible.length === 0
        ? ''
        : table(visible.map((part, index) => row(part, ` style="padding:${index === 0 ? 0 : gap}px 0 0;text-align:inherit"`)).join(''));
}

/** Table that is as wide as its content; with `cols` as class its `stack` cells stand below each other on phones. */
export function shrinkTable(rows: string, align: 'left' | 'center' = 'left', classes = ''): string {
    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"${classes === '' ? '' : ` class="${classes}"`}${align === 'center' ? ' align="center"' : ''} style="border-collapse:separate${align === 'center' ? ';margin:0 auto' : ''}">${rows}</table>`;
}
