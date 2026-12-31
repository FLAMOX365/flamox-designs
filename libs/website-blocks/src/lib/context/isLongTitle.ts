/** Titles from about two lines on, or with a word as long as a whole line, are set smaller so they do not fill the screen. */
export function isLongTitle(...parts: readonly (string | undefined)[]): boolean {
    const title = parts.filter(Boolean).join(' ');
    return title.length > 60 || title.split(/[\s–-]+/).some((word) => word.length > 24);
}
