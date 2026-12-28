const providers = [
    {
        name: 'YouTube',
        pattern: /^(?:youtu\.be\/|(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})(?:[?&#/].*)?$/u,
        embed: 'https://www.youtube-nocookie.com/embed/',
    },
    { name: 'Vimeo', pattern: /^(?:www\.)?(?:player\.)?vimeo\.com\/(?:video\/)?(\d{5,12})(?:[?&#/].*)?$/u, embed: 'https://player.vimeo.com/video/' },
] as const;

/**
 * A video of a supported service.
 *
 * @remarks Only the identifier from the entered link is used, so the embedded address always belongs to a known service.
 *
 * @public
 */
export class VideoLink {
    // #region Ctor

    private constructor(
        public readonly provider: string,
        /** The address for an embedded player. */
        public readonly embedUrl: string,
    ) {}

    // #endregion

    // #region Methods

    /**
     * Reads a link that a user copied from YouTube or Vimeo.
     *
     * @returns Nothing for any other address.
     */
    public static parse(value: string): VideoLink | undefined {
        const address = value.trim().replace(/^https?:\/\//u, '');
        for (const { name, pattern, embed } of providers) {
            const id = pattern.exec(address)?.[1];
            if (id) return new VideoLink(name, embed + id);
        }
        return undefined;
    }

    // #endregion
}
