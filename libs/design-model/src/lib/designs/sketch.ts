type Role = 'accent' | 'brand' | 'field' | 'active' | 'light' | 'line' | 'text';

const main = 'var(--sketch-main,#bf1818)';
const line = 'var(--sketch-line,color-mix(in oklch,currentColor 16%,transparent))';
const fills: Readonly<Record<Role, string>> = {
    accent: `fill="${main}" rx="2.5"`,
    brand: `fill="${main}"`,
    field: `fill="none" stroke="${line}" rx="4"`,
    active: `fill="none" stroke="${main}" rx="4"`,
    light: 'fill="var(--sketch-light,rgb(255 255 255 / .95))" rx="2.5"',
    line: `fill="${line}" rx="2.5"`,
    text: 'fill="var(--sketch-text,color-mix(in oklch,currentColor 30%,transparent))" rx="2.5"',
};

/** Draws one rectangle of a sketch. Outlined roles sit on half pixels, so that their lines stay sharp. */
export function shape(role: Role, x: number, y: number, width: number, height: number, radius?: number): string {
    const look = radius === undefined ? fills[role] : `${fills[role].replace(/ rx="[^"]*"/u, '')} rx="${radius}"`;
    const offset = role === 'field' || role === 'active' ? 0.5 : 0;
    return `<rect x="${x + offset}" y="${y + offset}" width="${width}" height="${height}" ${look}/>`;
}

/** Draws the page with its navigation around the shapes of a design. */
export function sketch(...shapes: readonly string[]): string {
    const page = `<rect x="30.5" y="16.5" width="239" height="155" rx="6" fill="var(--sketch-surface,color-mix(in oklch,currentColor 6%,transparent))" stroke="${line}"/>`;
    const navigation = [shape('accent', 44, 27, 26, 5), shape('line', 170, 27, 22, 5), shape('line', 200, 27, 22, 5), shape('line', 230, 27, 26, 5)];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 188" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${[page, ...shapes, ...navigation].join('')}</svg>`;
}
