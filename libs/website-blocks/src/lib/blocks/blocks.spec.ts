// #region Imports

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// #endregion

const library = join(import.meta.dirname, '..');
const read = (extension: string) =>
    readdirSync(library, { recursive: true, encoding: 'utf8' })
        .filter((file) => file.endsWith(extension) && !file.endsWith('.spec.ts'))
        .map((file) => ({ file: file.replaceAll('\\', '/'), text: readFileSync(join(library, file), 'utf8') }));
const components = read('.astro');
const sources = [...components, ...read('.ts')];

describe('blocks', () => {
    it('are closed units that use no other component of this package', () => {
        const connected = components.filter(({ file, text }) => file.startsWith('blocks/') && /from '[^']*\.astro'/u.test(text));
        expect(connected.map(({ file }) => file)).toEqual([]);
    });

    it('use the Mosaik elements instead of their own ones', () => {
        const own = sources.filter(({ text }) => /extends (?:HTML|Lit)\w*Element|customElements\.define\(/u.test(text));
        expect(own.map(({ file }) => file)).toEqual([]);
    });

    it('load every Mosaik element they use', () => {
        const missing = components.flatMap(({ file, text }) => {
            const used = new Set([...text.matchAll(/<(mosaik-[a-z-]+)/gu)].map(([, tag = '']) => tag));
            const loaded = /mosaik-elements-(?:foundation|astro)\/components\//u.test(text);
            return used.size && !loaded ? [file] : [];
        });
        expect(missing).toEqual([]);
    });

    it('take every visible text from the labels', () => {
        const written = components.flatMap(({ file, text }) => {
            const markup = text.replace(/^---[\s\S]*?\n---/u, '').replace(/<(script|style)[\s\S]*?<\/\1>/gu, '');
            return [...markup.matchAll(/(?<!=)>\s*(\p{L}{2}[^<>{}=]*)(?=[<{])/gu)].map(([, words = '']) => `${file}: ${words.trim()}`);
        });
        expect(written).toEqual([]);
    });

    it('use only registered icons', () => {
        const setup = sources.find(({ file }) => file === 'setup.ts')?.text ?? '';
        const [, list = ''] = /registerIconSet\('reicon', \{([\s\S]*?)\n\}\);/u.exec(setup) ?? [];
        const registered = [...list.matchAll(/^ {4}'?([\w-]+)'?[:,]/gmu)].map(([, name]) => name);
        const used = components.flatMap(({ text }) => [...text.matchAll(/ icon="([^"{]+)"/gu)].map(([, name]) => name));
        expect(registered.length).toBeGreaterThan(20);
        expect([...new Set(used)].filter((name) => !registered.includes(name))).toEqual([]);
    });
});
